describe('index.html', () => {
	let doc;

	beforeAll(async () => {
		const res = await fetch('../index.html');
		const text = await res.text();
		doc = new DOMParser().parseFromString(text, 'text/html');
	});

	it('contains a <section> tag with #canvas id', () => {
		const el = doc.querySelector('section#canvas');
		expect(el).not.toBeNull();
	});

	it('the tag section#canvas that exists within it is empty', () => {
		const el = doc.querySelector('section#canvas');
		expect(el.innerHTML.trim()).toBe('');
	});
});