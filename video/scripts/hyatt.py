import torch, soundfile as sf, numpy as np
from kokoro import KModel, KPipeline

assert torch.version.cuda is None
torch.set_num_threads(2)
model = KModel(
    config=".kokoro/model/config.json",
    model=".kokoro/model/kokoro-v1_0.pth",
    repo_id="hexgrad/Kokoro-82M",
).eval()
pipeline = KPipeline(
    lang_code="a", model=model, device="cpu", repo_id="hexgrad/Kokoro-82M"
)
from pathlib import Path
import re, json, textwrap

script = Path("../script2.md").read_text().split("## Sources")[0]
sections = re.split(r"^## [1-7]\. .*?$", script, flags=re.M)[1:]
assert len(sections) == 7
tracks = []
Path("public/video2").mkdir(exist_ok=True)
for i, section in enumerate(sections, 1):
    parts, cues, tokens = [], [], []
    for line in section.splitlines():
        if not line.strip() or line.startswith("**VISUAL"):
            continue
        for sentence in re.split(r"(?<=[.?]) ", line.replace("**", "")):
            start = sum(map(len, parts)) / 24000
            cues.append(start)
            print(i, len(cues) - 1, start, sentence, flush=True)
            (result,) = pipeline(sentence, voice=".kokoro/model/af_heart.pt")
            tokens.append(
                [[t.text, t.whitespace, t.start_ts, t.end_ts] for t in result.tokens]
            )
            parts.extend([result.audio.numpy(), np.zeros(7200, dtype="float32")])
    samples = np.concatenate(parts)
    assert np.isfinite(samples).all()
    sf.write(f"public/video2/{i:02}.mp3", samples, 24000)
    tracks.append(
        dict(cues=cues, tokens=tokens, frames=int(np.ceil(len(samples) / 800)))
    )

for s in tracks:
    captions = s["captions"] = []
    for start, ts in zip(s["cues"], s.pop("tokens")):
        while ts:
            n = len(ts)

            def phrase(n):
                return "".join(a + b for a, b, *_ in ts[:n]).strip()

            if len(phrase(n)) > 86:
                options = [
                    j for j in range(1, n) if ts[j - 1][1] and 25 < len(phrase(j)) <= 81
                ]
                n = min(
                    options,
                    key=lambda j: abs(len(phrase(j)) - min(66, len(phrase(n)) / 2))
                    - 18
                    * (
                        phrase(j).endswith(",")
                        or ts[j][0]
                        in [
                            "and",
                            "but",
                            "that",
                            "with",
                            "of",
                            "to",
                            "from",
                            "on",
                            "the",
                            "would",
                        ]
                    ),
                )
            line = phrase(n)
            if len(line) > 55:
                line = textwrap.fill(
                    line,
                    width=next(
                        w
                        for w in range(len(line) // 2, 56)
                        if len(textwrap.wrap(line, width=w, break_on_hyphens=False))
                        <= 2
                    ),
                    break_on_hyphens=False,
                )
            captions.append(
                dict(
                    text=line,
                    startMs=round((start + (ts[0][2] or 0)) * 1000) - 70,
                    endMs=round(
                        (start + (ts[n][2] if n < len(ts) else ts[-1][3] + 0.14)) * 1000
                    )
                    - (70 if n < len(ts) else 0),
                    timestampMs=None,
                    confidence=None,
                )
            )
            ts = ts[n:]
json.dump(tracks, open("src/hyatt.json", "w"), indent=2, ensure_ascii=False)
