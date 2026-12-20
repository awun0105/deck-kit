# Security and privacy

Report security concerns privately through [GitHub security advisories](https://github.com/awun0105/deck-kit/security/advisories/new) when available. If private reporting is unavailable, request a private contact through an issue without disclosing sensitive details. Include the version and affected workflow. Fixes target the current release line.

HTML decks run JavaScript. Open, serve, bundle, check and export trusted files only. A bundle can include local files referenced by the HTML or CSS. Review imported material, linked scripts, remote embeds and file paths first. Keep Chrome sandboxing enabled.

The editor binds to 127.0.0.1 on a random port. Its URL grants access to the document and supported assets in its folder. Keep the URL private, use a dedicated deck folder and stop the server with Ctrl+C. The editor checks Host, Origin on writes, source revision and disk contents. An external edit requires reloading after preserving pending edits. Atomic replacement protects against partial writes. It cannot coordinate every concurrent external editor.

Local drafts and file grants may remain in the browser profile. Unlink the file in presenter settings and clear site data on shared computers. Direct file access can request permission again. Verify the selected path even when two files have the same title.

A bundle, handout or PowerPoint file may carry private notes. Default deploy removes aside.notes, data-notes and the speaker-notes element. Custom scripts, comments, other metadata, hidden content, pictures, media and public links still need manual review. Use a dry run first. Never publish an editor URL or include one in a bug report.
