"""試作品を家の中のスマホから開けるようにする小さなサーバー（家庭内 LAN 専用）。

    /usr/bin/python3 src/tools/serve_lan.py [--port 8781] [--host 0.0.0.0]

- `docs/ui/prototype/` を配る。引用の画像（`quotes` → リポジトリの外の非公開の置き場）も出る
- 家の中（プライベート・ループバック）の IP 以外は 403。ルーターの設定を誤っても引用の画像を外に出さない
- Python の標準ライブラリだけで動く
"""
from __future__ import annotations

import argparse
import ipaddress
import logging
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

log = logging.getLogger("scenetrail_lan")
ROOT = Path(__file__).resolve().parents[2]
DIR = ROOT / "docs" / "ui" / "prototype"
SOCKET_TIMEOUT = 30


def client_allowed(addr: str) -> bool:
    """家の中（プライベート・ループバック）からだけ受ける。"""
    try:
        ip = ipaddress.ip_address(addr)
    except ValueError:
        return False
    if isinstance(ip, ipaddress.IPv6Address) and ip.ipv4_mapped:
        ip = ip.ipv4_mapped
    return ip.is_loopback or (ip.is_private and not ip.is_global)


class Handler(SimpleHTTPRequestHandler):
    timeout = SOCKET_TIMEOUT

    def log_message(self, fmt, *args):  # noqa: N802
        log.info("%s %s", self.client_address[0], fmt % args)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def _allowed(self) -> bool:
        if client_allowed(self.client_address[0]):
            return True
        log.warning("家の外からのアクセスを断った: %s", self.client_address[0])
        self.send_error(403)
        return False

    def do_GET(self):  # noqa: N802
        if self._allowed():
            super().do_GET()

    def do_HEAD(self):  # noqa: N802
        if self._allowed():
            super().do_HEAD()


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=8781)
    ap.add_argument("--host", default="0.0.0.0")
    a = ap.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    if not (DIR / "index.html").is_file():
        sys.exit(f"試作品がありません（docs/ui ブランチで動かす）: {DIR}")
    if not (DIR / "quotes").exists():
        log.warning("引用の画像の置き場が見つかりません（枠だけになります）: %s", DIR / "quotes")
    srv = ThreadingHTTPServer((a.host, a.port), partial(Handler, directory=str(DIR)))
    log.info("起動: http://%s:%d/  (%s)", a.host, a.port, DIR)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        srv.server_close()


if __name__ == "__main__":
    main()
