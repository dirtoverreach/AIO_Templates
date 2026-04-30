# Deployment Guide

## Server Details

| Item | Value |
|---|---|
| Linode IP | 172.233.208.84 |
| User | jdiveley |
| Remote base | `/var/www/templates/` |
| Domain | dirtoverreach.com |

## Subdomains

| Site | URL | Remote dir |
|---|---|---|
| Hub | templates.dirtoverreach.com | `/var/www/templates/hub` |
| Food Truck | foodtruck.dirtoverreach.com | `/var/www/templates/foodtruck` |
| Lawyer | lawyer.dirtoverreach.com | `/var/www/templates/lawyer` |
| Realtor | realtor.dirtoverreach.com | `/var/www/templates/realtor` |

---

## Deploying

Run from Git Bash or WSL (requires `rsync` and SSH key access):

```bash
# Deploy everything
./deploy/deploy.sh

# Deploy one site
./deploy/deploy.sh hub
./deploy/deploy.sh realtor
```

**Order matters on first deploy:** Deploy the template sites before the hub, so their URLs are live when the hub references them.

---

## Nginx Setup (one-time per site)

SSH into the server and symlink each config into `sites-enabled`:

```bash
ssh jdiveley@172.233.208.84

sudo ln -sf /var/www/templates/deploy/sites/hub.conf       /etc/nginx/sites-enabled/
sudo ln -sf /var/www/templates/deploy/sites/foodtruck.conf  /etc/nginx/sites-enabled/
sudo ln -sf /var/www/templates/deploy/sites/lawyer.conf     /etc/nginx/sites-enabled/
sudo ln -sf /var/www/templates/deploy/sites/realtor.conf    /etc/nginx/sites-enabled/

sudo nginx -t && sudo systemctl reload nginx
```

---

## HTTPS (Certbot)

```bash
sudo certbot --nginx \
  -d templates.dirtoverreach.com \
  -d foodtruck.dirtoverreach.com \
  -d lawyer.dirtoverreach.com \
  -d realtor.dirtoverreach.com
```

Certbot auto-renews. After the first run it rewrites the nginx configs to add port 443.

---

## DNS Records

At the Linode DNS panel, create these A records (all pointing to the same IP):

```
templates.dirtoverreach.com  →  172.233.208.84
foodtruck.dirtoverreach.com  →  172.233.208.84
lawyer.dirtoverreach.com     →  172.233.208.84
realtor.dirtoverreach.com    →  172.233.208.84
```

---

## Adding a New Template

1. **`src/config/templates.js`** — add one object to the `templates` array in the hub repo.
2. **`deploy/sites/<name>.conf`** — copy `_template.conf.example`, replace `SUBDOMAIN` and `REMOTE_DIR`.
3. **`deploy/deploy.sh`** — add one line to the `SITES` map.
4. **DNS** — add an A record for the new subdomain.
5. **Nginx** — symlink the new `.conf` and reload.
6. **Certbot** — `sudo certbot --nginx -d <name>.dirtoverreach.com`.
7. **Thumbnail** — add a screenshot to `public/thumbnails/<id>.jpg` in the hub repo.
