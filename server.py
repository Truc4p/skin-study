import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent
RESTRICTED_DIRECTORY = "dermatology books"


class SkinStudyHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_head(self):
        requested_path = unquote(urlsplit(self.path).path)
        if RESTRICTED_DIRECTORY in PurePosixPath(requested_path).parts:
            self.send_error(404)
            return None
        return super().send_head()


def main():
    parser = argparse.ArgumentParser(description="Serve SkinStudy locally without exposing source books.")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()

    server = ThreadingHTTPServer(("127.0.0.1", args.port), SkinStudyHandler)
    print(f"SkinStudy is available at http://127.0.0.1:{args.port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping SkinStudy server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
