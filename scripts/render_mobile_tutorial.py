"""Render six compact, silent 24-second in-app guides with readable captions.

Run with Python/Pillow and ffmpeg. Download NotoSansCJKsc-Regular.otf into
generated-artifacts/tutorial-font.otf first; the large font and working frames
are intentionally excluded from version control.
"""
import math
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
FONT = ROOT / "generated-artifacts/tutorial-font.otf"
OUT = ROOT / "artifacts/blue-neighbor/assets/videos"
NAVY, BLUE, PALE, WHITE, INK = "#0B2E66", "#1450A3", "#EEF5FC", "#FBFDFF", "#0B2545"

# Titles, captions and action labels match the implemented app functions.
TEXT = {
    "en": [
        ("Choose your language", "Tap a language on Home.", ["English", "Español", "Français", "Italiano"]),
        ("Find local resources", "Tap a service to get help.", ["Food pantry", "Transportation", "Meal delivery"]),
        ("Set daily reminders", "Choose a task and time.", ["Medicine", "09:00", "Save reminder"]),
        ("Choose easy recipes", "Pick a cuisine and optional swaps.", ["Chinese", "Italian", "Lower sodium", "Carb-conscious"]),
        ("Know where to get help", "Routine care: provider. Emergency: 911.", ["See a provider", "911 / Fall help", "Manual call only"]),
        ("Make text comfortable", "Open Help & Settings. Replay anytime.", ["Text size", "Smaller", "Standard", "Largest"]),
    ],
    "es": [
        ("Elija su idioma", "Toque un idioma en Inicio.", ["English", "Español", "Français", "Italiano"]),
        ("Encuentre recursos", "Toque un servicio para obtener ayuda.", ["Despensa de alimentos", "Transporte", "Comidas a domicilio"]),
        ("Recordatorios diarios", "Elija una tarea y una hora.", ["Medicamento", "09:00", "Guardar recordatorio"]),
        ("Recetas sencillas", "Elija cocina y cambios opcionales.", ["China", "Italiana", "Menos sodio", "Cuidar carbohidratos"]),
        ("Dónde pedir ayuda", "Atención habitual: proveedor. Urgencias: 911.", ["Ver a un proveedor", "911 / Ayuda por caída", "Solo llamada manual"]),
        ("Ajuste el texto", "Abra Ayuda y ajustes. Repita esta guía.", ["Tamaño del texto", "Más pequeño", "Normal", "El más grande"]),
    ],
    "fr": [
        ("Choisissez la langue", "Touchez une langue sur l'accueil.", ["English", "Español", "Français", "Italiano"]),
        ("Trouvez des ressources", "Touchez un service pour obtenir de l'aide.", ["Banque alimentaire", "Transport", "Livraison de repas"]),
        ("Rappels quotidiens", "Choisissez une tâche et une heure.", ["Médicament", "09:00", "Enregistrer le rappel"]),
        ("Recettes faciles", "Choisissez une cuisine et des adaptations.", ["Chinoise", "Italienne", "Moins de sodium", "Glucides adaptés"]),
        ("Où demander de l'aide", "Soins courants : soignant. Urgence : 911.", ["Consulter un soignant", "911 / Aide après chute", "Appel manuel uniquement"]),
        ("Ajustez le texte", "Ouvrez Aide et réglages. Revoyez ce guide.", ["Taille du texte", "Plus petit", "Standard", "Le plus grand"]),
    ],
    "it": [
        ("Scelga la lingua", "Tocchi una lingua nella schermata iniziale.", ["English", "Español", "Français", "Italiano"]),
        ("Trovi le risorse", "Tocchi un servizio per ricevere aiuto.", ["Banco alimentare", "Trasporto", "Pasti a domicilio"]),
        ("Promemoria quotidiani", "Scelga attività e orario.", ["Medicinale", "09:00", "Salva promemoria"]),
        ("Ricette semplici", "Scelga cucina e modifiche facoltative.", ["Cinese", "Italiana", "Meno sodio", "Carboidrati moderati"]),
        ("Dove chiedere aiuto", "Cure ordinarie: medico. Emergenza: 911.", ["Vedere un medico", "911 / Aiuto per caduta", "Solo chiamata manuale"]),
        ("Regoli il testo", "Apra Aiuto e impostazioni. Riveda la guida.", ["Dimensione del testo", "Più piccolo", "Normale", "Il più grande"]),
    ],
    "zh-Hant": [
        ("選擇您的語言", "在首頁點選語言按鈕。", ["繁體中文", "简体中文", "English", "Español"]),
        ("尋找附近資源", "點選服務，查看求助方法。", ["附近食物銀行", "交通接送", "送餐到府"]),
        ("設定每日提醒", "選擇事項及時間。", ["服藥提醒", "09:00", "儲存提醒"]),
        ("簡單易讀食譜", "選擇菜系及自選健康調整。", ["中式", "意式", "減少鈉鹽", "適量碳水化合物"]),
        ("需要協助時", "一般看診找醫護；緊急情況撥打911。", ["聯絡醫護人員", "911／跌倒求助", "僅協助自行撥打電話"]),
        ("調整文字大小", "打開幫助與設定，可隨時重看教學。", ["文字大小", "較小", "標準", "最大"]),
    ],
    "zh-Hans": [
        ("选择您的语言", "在首页点选语言按钮。", ["繁體中文", "简体中文", "English", "Español"]),
        ("寻找附近资源", "点选服务，查看求助方法。", ["附近食物银行", "交通接送", "送餐到家"]),
        ("设置每日提醒", "选择事项及时间。", ["服药提醒", "09:00", "保存提醒"]),
        ("简单易读食谱", "选择菜系及自选健康调整。", ["中式", "意式", "减少钠盐", "适量碳水化合物"]),
        ("需要协助时", "一般看诊找医护；紧急情况拨打911。", ["联系医护人员", "911／跌倒求助", "仅协助自行拨打电话"]),
        ("调整文字大小", "打开帮助与设置，可随时重看教学。", ["文字大小", "较小", "标准", "最大"]),
    ],
}


def font(size):
    return ImageFont.truetype(str(FONT), size)


def lines(draw, text, face, width):
    # Character-level wrapping also works for CJK, which has no word spaces.
    result, line = [], ""
    for char in text:
        if draw.textlength(line + char, font=face) > width and line:
            result.append(line.rstrip())
            line = char.lstrip()
        else:
            line += char
    if line:
        result.append(line)
    return result


def wrapped(draw, text, xy, size, width, color, spacing=8):
    x, y = xy
    for line in lines(draw, text, font(size), width):
        draw.text((x, y), line, font=font(size), fill=color)
        y += size + spacing
    return y


def frame(scene, progress, elapsed):
    title, caption, labels = scene
    im = Image.new("RGB", (480, 720), PALE)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, -35, 480, 202), radius=38, fill=NAVY)
    d.text((28, 20), "Blue Neighbor", font=font(25), fill=WHITE)
    d.text((406, 24), f"{int(elapsed // 4) + 1}/6", font=font(19), fill="#BFDDF7")
    wrapped(d, title, (28, 66), 30, 420, WHITE)

    # A simplified native screen, with a pulsing touch cue on the active item.
    d.rounded_rectangle((20, 225, 460, 560), radius=24, fill=WHITE, outline="#B9D2EC", width=2)
    positions = []
    height, gap = (58, 14) if len(labels) == 4 else (72, 24)
    for i, label in enumerate(labels):
        y = 246 + i * (height + gap)
        red = "911" in label
        fill = "#B42318" if red else BLUE if i == 0 else "#DCEBFA"
        foreground = WHITE if red or i == 0 else INK
        d.rounded_rectangle((38, y, 442, y + height), radius=16, fill=fill)
        size = 23
        while d.textlength(label, font=font(size)) > 368 and size > 17:
            size -= 1
        d.text((54, y + (height - size) / 2 - 5), label, font=font(size), fill=foreground)
        positions.append((408, y + height / 2))
    target = min(len(positions) - 1, int(progress * len(positions)))
    x, y = positions[target]
    radius = int(10 + 4 * math.sin(progress * math.pi * 8))
    d.ellipse((x-radius, y-radius, x+radius, y+radius), outline="#5FA8E8", width=4)
    # Fixed readable captions; never overlays the controls.
    wrapped(d, caption, (26, 580), 25, 428, INK, 6)
    d.rounded_rectangle((26, 687, 454, 695), radius=4, fill="#DCEBFA")
    d.rounded_rectangle((26, 687, 26 + int(428 * elapsed / 24), 695), radius=4, fill=BLUE)
    return im


def render(lang, scenes):
    target = OUT / f"tutorial-{lang}.mp4"
    # Low frame rate is intentional for a calm tutorial and keeps the bundled
    # videos compact. The six delivered files together are under a few MB.
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo",
        "-vcodec", "rawvideo", "-pix_fmt", "rgb24", "-s", "480x720",
        "-r", "10", "-i", "-", "-an", "-c:v", "libx264",
        "-preset", "fast", "-crf", "30", "-pix_fmt", "yuv420p",
        "-movflags", "+faststart", str(target),
    ]
    process = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for tick in range(240):
        seconds = tick / 10
        index = min(5, int(seconds // 4))
        process.stdin.write(frame(scenes[index], (seconds % 4) / 4, seconds).tobytes())
    process.stdin.close()
    if process.wait():
        raise RuntimeError(f"ffmpeg failed for {lang}")
    print(f"{target.relative_to(ROOT)}: {target.stat().st_size:,} bytes", flush=True)


def render_web(lang):
    # Some preview browsers do not include proprietary H.264 decoders.
    target = OUT / f"tutorial-{lang}.webm"
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-i",
        str(OUT / f"tutorial-{lang}.mp4"), "-an", "-c:v", "libvpx-vp9",
        "-b:v", "0", "-crf", "38", "-cpu-used", "4", str(target),
    ], check=True)
    print(f"{target.relative_to(ROOT)}: {target.stat().st_size:,} bytes", flush=True)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for language, content in TEXT.items():
        if "--web-only" not in sys.argv:
            render(language, content)
        render_web(language)
