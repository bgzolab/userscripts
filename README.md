This is a repo stored userscripts exported by tampermonkey.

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
