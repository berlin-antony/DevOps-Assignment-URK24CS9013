# Question 2 - Online Shopping Application CI/CD

A simple Node.js shopping API used to demonstrate automated testing, Docker packaging and GitHub Actions.

## Run locally
```bash
npm test
npm start
```
Open `http://localhost:3000/health` and `http://localhost:3000/products`.

## Run with Docker
```bash
docker build -t online-shopping-demo .
docker run --rm -p 3000:3000 online-shopping-demo
```

## CI/CD workflow
The GitHub Actions workflow runs on pushes and pull requests to `main`. It checks out the code, sets up Node.js, runs three automated tests and builds a Docker image. On a push to `main`, it also publishes the image to GitHub Container Registry (GHCR).

This practical demonstrates automated build, test and container-image delivery. Running the image in a live cloud service is a separate deployment step and requires a cloud account and deployment credentials; none are hard-coded in this student project.
