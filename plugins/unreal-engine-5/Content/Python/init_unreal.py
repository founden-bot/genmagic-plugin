"""
Unreal Engine 5 startup hook (Content/Python/init_unreal.py).

Automatically registers a "GenMagic AI Studio" submenu under Unreal Editor's
Tools menu when the PythonScriptPlugin is enabled.
"""

from __future__ import annotations

import webbrowser

try:
    import unreal  # type: ignore
except ImportError:
    unreal = None

from genmagic_client import KEY_URL, PRICING_URL


def register_genmagic_menu() -> bool:
    if unreal is None:
        return False
    menus = unreal.ToolMenus.get()
    if menus is None:
        return False
    tools_menu = menus.find_menu("LevelEditor.MainMenu.Tools")
    if tools_menu is None:
        return False

    sub_menu = tools_menu.add_sub_menu(
        "GenMagicMenu",
        "GenMagic",
        "GenMagicAIStudio",
        "GenMagic AI Studio",
        "Generate textures, NPC dialogue, music cues, and Sequencer previs clips directly into /Game/GenMagic",
    )

    entries = [
        (
            "GenMagicUsage",
            "Check Balance & Runway",
            "Log current GenMagic USD balance and Auto Top-Up status to Output Log",
            "import json, unreal, genmagic_client; unreal.log(json.dumps(genmagic_client.GenMagicClient().get_usage(), indent=2))",
        ),
        (
            "GenMagicDocs",
            "Open API Key & Credit Packs",
            "Open genmagic.co/unreal to create an API key or top up pay-as-you-go studio credit",
            f"import webbrowser; webbrowser.open({PRICING_URL!r})",
        ),
        (
            "GenMagicKey",
            "Get GenMagic API Key ($0.50 Free)",
            "Open genmagic.co/get-api-key in your browser",
            f"import webbrowser; webbrowser.open({KEY_URL!r})",
        ),
    ]

    for name, label, tooltip, py_cmd in entries:
        entry = unreal.ToolMenuEntry(
            name=name,
            type=unreal.MultiBlockType.MENU_ENTRY,
            insert_position=unreal.ToolMenuInsert("", unreal.ToolMenuInsertType.DEFAULT),
        )
        entry.set_label(label)
        entry.set_tool_tip(tooltip)
        entry.set_string_command(
            unreal.ToolMenuStringCommandType.PYTHON,
            "",
            py_cmd,
        )
        sub_menu.add_menu_entry("GenMagicActions", entry)

    menus.refresh_all_widgets()
    unreal.log("GenMagic AI Studio menu registered under Tools > GenMagic AI Studio.")
    return True


if unreal is not None:
    register_genmagic_menu()
