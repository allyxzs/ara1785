.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1785 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1785 demo
grafico:
	./bin/ara1785 grafico assets/grafico.svg
serve:
	./bin/ara1785 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1785 grafico /tmp/ara1785-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1785-grafico-check.svg
	./bin/ara1785 demo > /dev/null
	./bin/ara1785 explore exemplo/jogos.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
