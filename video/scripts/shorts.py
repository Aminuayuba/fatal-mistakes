import torch, soundfile as sf, numpy as np
from kokoro import KModel, KPipeline
assert torch.version.cuda is None
torch.set_num_threads(2)
model = KModel(config=".kokoro/model/config.json", model=".kokoro/model/kokoro-v1_0.pth", repo_id="hexgrad/Kokoro-82M").eval()
pipeline = KPipeline(lang_code='a', model=model, device="cpu", repo_id="hexgrad/Kokoro-82M")
from pathlib import Path
import re, json

# | separates captions within one continuous utterance. / marks a line break.
scripts = [
    [
        "This pressure/reading|should have stopped/everything.",
        "1,400 psi|on the drill pipe,|while another line/showed no flow.",
        "On the Deepwater/Horizon,|the difference/was explained|as a bladder effect.",
        "The test/was accepted.",
        "Less than two/hours later,|the rig exploded.",
        "Eleven people died.",
    ],
    [
        "The Deepwater/Horizon|had a last line/of defence:|two steel blades|built to cut the pipe|and seal the well.",
        "They didn't seal it.",
        "The drill pipe/was off centre.",
        "The US Chemical/Safety Board|concluded that/pressure|had buckled it,|and the blades|likely punctured it/instead.",
    ],
    [
        "8:52 pm.",
        "BP's modelling|shows the well/starting to flow.",
        "9:08.",
        "Pressure climbs|while the pumps/are off.",
        "About 9:30.",
        "The crew notices/something wrong.",
        "9:38.",
        "Gas is in the riser,|heading for the rig.",
        "9:49.",
        "The first explosion.",
    ],
]

def spoken(s):
    for a,b in [('1,400 psi','fourteen hundred P.S.I.'),('US Chemical','U.S. Chemical'),("BP's","B.P.'s"),('8:52 pm.','eight fifty-two P.M.'),('9:08','nine oh eight'),('9:30','nine thirty'),('9:38','nine thirty-eight'),('9:49','nine forty-nine')]:
        s=s.replace(a,b)
    return s.replace('/',' ')

def norm(s):
    return re.sub('[^a-z]', '', s.lower())

tracks=[]
for i,script in enumerate(scripts,1):
    audio=[]
    captions=[]
    for sentence in script:
        pages=sentence.split('|')
        r,=pipeline(spoken(' '.join(pages)),voice=".kokoro/model/af_heart.pt")
        print(i,sentence,r.phonemes,flush=True)
        start=sum(map(len,audio))/24
        audio.extend([r.audio.numpy(), np.zeros(5280,dtype=np.float32)])
        bounds=[round(start)]
        for j in range(1,len(pages)):
            prefix=norm(spoken(' '.join(pages[:j])))
            acc=''
            for t in r.tokens:
                if norm(acc)==prefix and t.start_ts is not None:
                    bounds.append(round(start+1000*t.start_ts))
                    break
                acc+=t.text
            else:
                raise ValueError((prefix,acc))
        bounds.append(round(sum(map(len,audio))/24))
        for page,a,b in zip(pages,bounds,bounds[1:]):
            captions.append(dict(text=page.replace('/','\n'),startMs=a,endMs=b,timestampMs=None,confidence=None))
    samples=np.concatenate(audio)
    assert np.isfinite(samples).all() and len(samples)<60*24000
    sf.write(f'public/short{i}.mp3',samples,24000)
    tracks.append(captions)
Path("src/shorts.json").write_text(json.dumps(tracks,indent=2)+"\n")
