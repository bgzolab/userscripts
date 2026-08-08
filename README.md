![](https://pub-89c11651a8434f18a530bd6f93e399da.r2.dev/2026/20260808152841096.webp)

This is a repo stored tampermonkey userscripts.

## Quick Start

### Usage

1. Download package in release. 
2. Import zip file in tampermonkey.
3. Enjoy.


## Maintenance

### Backup

Backup your tampermonkey scripts, commit and push to the `tampermonkey` branch:

```shell
# export your scripts from Tampermonkey dashboard as a zip, e.g. tampermonkey-backup-chrome-XXX.zip
./backup.sh ~/Downloads/tampermonkey-backup-chrome-XXX.zip
git push
```

`backup.sh` extracts the zip into `tampermonkey/`, commits and lets you push the changes.
