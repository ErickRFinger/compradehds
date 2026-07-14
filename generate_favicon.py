import os
from PIL import Image, ImageDraw

def create_favicon():
    # 64x64 Canvas with transparency (RGBA)
    size = (64, 64)
    img = Image.new("RGBA", size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # 1. Dark Blue Circle Background with Amber Yellow Outline
    # Circle bounds: x0, y0, x1, y1
    draw.ellipse([2, 2, 62, 62], fill=(10, 25, 47, 255), outline=(255, 176, 0, 255), width=2)
    
    # 2. Stylized Hard Drive Metal Casing (Rounded Rectangle)
    # Centered horizontally (x: 22 to 42), vertically (y: 16 to 48)
    draw.rounded_rectangle([22, 16, 42, 48], radius=3, fill=(17, 34, 64, 255), outline=(255, 176, 0, 255), width=2)
    
    # 3. Magnetic Platter (Circle inside upper half of HDD casing)
    # Centered at (32, 28)
    draw.ellipse([25, 21, 39, 35], fill=None, outline=(255, 176, 0, 255), width=2)
    
    # 4. Hinge and Read/Write Arm
    # Draw arm line from bottom right to platter center
    draw.line([36, 40, 32, 28], fill=(255, 176, 0, 255), width=2)
    # Draw small circle representing the arm pivot
    draw.ellipse([34, 38, 38, 42], fill=(255, 176, 0, 255))
    
    # Ensure directory exists and save
    os.makedirs("c:/Users/User/Desktop/HDS/images", exist_ok=True)
    img.save("c:/Users/User/Desktop/HDS/images/favicon.png", "PNG")
    print("Favicon successfully generated!")

if __name__ == "__main__":
    create_favicon()
