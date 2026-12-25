"""Run with Python 3 and Pillow before the first private preview build.

Parish scans and tourism images stay out of public Git. Use only with permission.
"""
from io import BytesIO
from pathlib import Path
from urllib.request import urlopen

from PIL import Image

ROOT = Path(__file__).resolve().parent
PHOTOS = {
    "stgeorge": "2019100411324657/org/Sv_Jurij_Zg_Gorje_Jost_Gantar_1920px.jpg?m=1671546376",
    "miklavz": "2019100411222954/org/Sv_Miklav___Jost_Gantar_1920px.jpg?m=1570182835",
    "ozbolt": "2019100411222724/org/Sv_O__bolt_Sp_Gorje_Jost_Gantar_1920px.jpg?m=1570182854",
}


def jpeg(url: str) -> bytes:
    with urlopen(url, timeout=30) as response:
        data = response.read()
    with Image.open(BytesIO(data), formats=["JPEG"]) as photo:
        photo.verify()
    return data


def prepare() -> None:
    assets = ROOT / "src/assets"
    archive = ROOT / "public/zvon"
    archive.mkdir(parents=True, exist_ok=True)
    for name, path in PHOTOS.items():
        target = assets / f"{name}.jpg"
        if not target.exists():
            target.write_bytes(jpeg(f"https://www.bled.si/img/{path}"))
    for issue, month, name in [
        (130, "2024-03", "cover"),
        (129, "2024-01", "january"),
        (128, "2023-12", "december"),
    ]:
        pdf = archive / f"{month}.pdf"
        cover = assets / f"{name}.jpg"
        if pdf.exists() and cover.exists():
            continue
        base = f"https://portal.rkc.si/uploads/0356/images/{month}/vsebina-{issue}"
        scans = [jpeg(f"{base}/g{i}.jpg") for i in range(1, 5)]
        pages = [Image.open(BytesIO(scan)).convert("RGB") for scan in scans]
        pages[0].save(pdf, save_all=True, append_images=pages[1:], resolution=110, quality=92)
        cover.write_bytes(scans[0])


if __name__ == "__main__":
    prepare()
