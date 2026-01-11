describe('index.html', () => {
	let doc;

	beforeAll(async () => {
		const res = await fetch('../index.html');
		const text = await res.text();
		doc = new DOMParser().parseFromString(text, 'text/html');
	});

	it('tem uma tag section com id #canvas', () => {
		const el = doc.querySelector('section#canvas');
		expect(el).not.toBeNull();
	});

	it('a tag section #canvas está vazia', () => {
		const el = doc.querySelector('section#canvas');
		expect(el.innerHTML.trim()).toBe('');
	});
});