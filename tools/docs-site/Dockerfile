# Lab 11 — pinned MkDocs toolchain for local builds (same versions as CI: docs/requirements.txt).
#   docker build -t gyp6-docs -f tools/docs-site/Dockerfile docs      (context = docs/: only requirements.txt is copied)
#   docker run --rm -v "${PWD}:/repo" gyp6-docs build --strict
#   docker run --rm -p 8000:8000 -v "${PWD}:/repo" gyp6-docs serve -a 0.0.0.0:8000
FROM python:3.12.8-slim-bookworm
RUN apt-get update -qq && apt-get install -y -qq --no-install-recommends git && rm -rf /var/lib/apt/lists/*
COPY requirements.txt /tmp/requirements.txt
RUN pip install --no-cache-dir -r /tmp/requirements.txt
# the repository is mounted from the host: git must trust it, otherwise git-revision-date can not read the history
RUN git config --global --add safe.directory '*'
WORKDIR /repo
EXPOSE 8000
ENTRYPOINT ["mkdocs"]
CMD ["build", "--strict"]
