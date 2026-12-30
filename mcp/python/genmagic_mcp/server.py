"""Runs the MCP server that ships in the `genmagic` package (genmagic/mcp_server.py), the one copy of it."""
from genmagic.mcp_server import TOOLS, call_tool, handle_message, main

__version__ = "1.2.2"
__all__ = ["TOOLS", "__version__", "call_tool", "handle_message", "main"]

if __name__ == "__main__":
    raise SystemExit(main())
