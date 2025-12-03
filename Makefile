.PHONY: build test docker-build deploy

build:
	npm run build

test:
	npm test

docker-build:
	docker build -t health-risk-profiler:latest .

deploy:
	kubectl apply -f k8s/
