---
title: Raspberry Pi homelab
date: 2026-09-20
summary: A Raspberry Pi in a Pironman 5 case, with a customized OLED status display.
type: tech
status: active
tags: [Linux, Raspberry Pi, Python]
---

My Raspberry Pi runs in a Pironman 5 case, which has a small OLED screen that shows system stats.

## What I did

I wanted to control what the screen displays, so I dug into the installed Python package and edited it directly with `grep`, `sed`, and `nano`. Now the display shows the stats I pick.

## The code

The Pironman 5's screen is a small SSD1306 OLED on the Pi's I2C bus. The loop is simple: read the system stats, draw them onto a frame, push the frame to the display, wait, repeat. This is the gist of what drives it, using `luma.oled` for the screen and `psutil` for the numbers.

```python
import time
import psutil
from luma.core.interface.serial import i2c
from luma.core.render import canvas
from luma.oled.device import ssd1306
from PIL import ImageFont

# The OLED sits on I2C bus 1 at address 0x3C
serial = i2c(port=1, address=0x3C)
device = ssd1306(serial, width=128, height=64)
font = ImageFont.load_default()

def cpu_temp():
    # The Pi exposes the SoC temperature here, in millidegrees C
    with open("/sys/class/thermal/thermal_zone0/temp") as f:
        return int(f.read()) / 1000

while True:
    cpu = psutil.cpu_percent()
    mem = psutil.virtual_memory().percent
    disk = psutil.disk_usage("/").percent
    temp = cpu_temp()

    # luma redraws the whole frame each pass, then flushes it to the screen
    with canvas(device) as draw:
        draw.text((0, 0),  f"CPU   {cpu:4.0f}%",  font=font, fill=255)
        draw.text((0, 16), f"MEM   {mem:4.0f}%",  font=font, fill=255)
        draw.text((0, 32), f"DISK  {disk:4.0f}%", font=font, fill=255)
        draw.text((0, 48), f"TEMP  {temp:4.1f}C", font=font, fill=255)

    time.sleep(2)
```

### Getting it running

Enable the I2C bus, find the screen on it, and install the two libraries:

```bash
# turn on the I2C bus
sudo raspi-config nonint do_i2c 0

# find the screen on the bus (you're looking for 0x3c)
sudo i2cdetect -y 1

# the two libraries the script uses
pip install luma.oled psutil
```

To make it come up on boot, drop it in a `systemd` service:

```ini
# /etc/systemd/system/oled-stats.service
[Unit]
Description=Pironman 5 OLED stats
After=multi-user.target

[Service]
ExecStart=/usr/bin/python3 /home/pi/oled_stats.py
Restart=always

[Install]
WantedBy=multi-user.target
```

Then `sudo systemctl enable --now oled-stats` and the stats are there every time the Pi boots.

### Putting live data on it

The stats above are all local, so there's no API key involved. If you want to throw something from the web on the screen, like the weather, that is where an API comes in. You keep the key in an environment variable so it never sits in the code:

```python
import os
import requests

# set it once in your shell: export WEATHER_KEY="your-key"
# (grab a free key from openweathermap.org)
KEY = os.environ["WEATHER_KEY"]
CITY = "Appleton,US"

def weather():
    r = requests.get(
        "https://api.openweathermap.org/data/2.5/weather",
        params={"q": CITY, "appid": KEY, "units": "imperial"},
        timeout=5,
    )
    d = r.json()
    return f"{d['name']} {d['main']['temp']:.0f}F"
```

Then drop `weather()` into the draw loop like any other line.

## What I learned

Navigating a Linux system from the terminal, reading someone else's Python code, and changing a running service without breaking it.
