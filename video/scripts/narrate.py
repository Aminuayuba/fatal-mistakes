import torch, soundfile as sf, numpy as np
from kokoro import KModel, KPipeline
assert torch.version.cuda is None
torch.set_num_threads(2)
model = KModel(config=".kokoro/model/config.json", model=".kokoro/model/kokoro-v1_0.pth", repo_id="hexgrad/Kokoro-82M").eval()
pipeline = KPipeline(lang_code='a', model=model, device="cpu", repo_id="hexgrad/Kokoro-82M")
from pathlib import Path
import re, json

words = {
    "20 April":"the twentieth of April", "2010":"twenty ten",
    "5,000":"five thousand", "18,360":"eighteen thousand three hundred and sixty",
    "1,400":"fourteen hundred", "1,017":"one thousand and seventeen",
    "1,263":"one thousand two hundred and sixty-three", "psi":"P.S.I.",
    "7:55":"seven fifty-five", "8:52 pm":"eight fifty-two P.M.",
    "9:08":"nine oh eight", "9:30":"nine thirty", "9:38":"nine thirty-eight",
    "9:41":"nine forty-one", "9:49 pm":"nine forty-nine P.M.",
    "33":"thirty-three", "87":"eighty-seven", "BP":"B.P.", "US ":"U.S. ",
}
script = Path("../script.md").read_text().split("## Sources")[0]
sections = re.split(r"^## [1-8]\. .*?$",script,flags=re.M)[1:]
assert len(sections)==8
timings=[]
for i,section in enumerate(sections,1):
    parts=[]
    starts=[]
    for line in section.splitlines():
        if not line.strip() or line.startswith("**VISUAL"): continue
        for sentence in re.split(r"(?<=[.?]) ",line.replace("**","")):
            if i==6 and sentence.startswith("Eleven"):
                parts.append(np.zeros(72000,dtype="float32"))
            starts.append(round(sum(map(len,parts))/24000,3))
            print(i,len(starts)-1,starts[-1],sentence,flush=True)
            for key,value in words.items():
                sentence=sentence.replace(key,value)
            assert not re.search(r"[0-9#*]",sentence)
            for _,phones,audio in pipeline(sentence,voice=".kokoro/model/af_heart.pt"):
                print(phones,flush=True)
                parts.append(audio.numpy())
            parts.append(np.zeros(7200,dtype="float32"))
    samples=np.concatenate(parts)
    assert np.isfinite(samples).all()
    sf.write(f"public/{i:02}.mp3",samples,24000)
    timings.append(starts)
Path("src/cues.ts").write_text("export const cues = "+json.dumps(timings,indent=2)+";\n")
