export class EntryDateParserInterface {

    constructor() {
        if (new.target === EntryDateParserInterface) {
            throw new TypeError("Cannot construct EntryDateParserInterface instances directly");
        }

        const abstractMethods = ['canParse', 'parse'];
        for (const method of abstractMethods) {
            if (this.constructor[method] === EntryDateParserInterface[method]) {
                throw new TypeError(`Must override method ${method}`);
            }
        }
    }

    static canParse(payload) {
        throw new Error('Not implemented');
    }

    static parse (payload) {
        throw new Error('Not implemented');
    }
}