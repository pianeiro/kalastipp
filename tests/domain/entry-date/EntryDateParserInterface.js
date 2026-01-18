import { EntryDateParserInterface } from "../../../src/domain/entry-date/EntryDateParserInterface.js";

describe("EntryDateParserInterface:", () => {
    beforeEach(() => {}),

    describe("its instance, ", () => {
        
        it("exists", () => {
            expect(EntryDateParserInterface).toBeDefined();
        });

        it("cannot be instantiated directly", () => {
            expect(() => new EntryDateParserInterface()).toThrow(
                new TypeError("Cannot construct EntryDateParserInterface instances directly")
            );
        });

        it("throws error if abstract methods are not overridden", () => {
            class ParserWithCanParseMethodNotImplemented extends EntryDateParserInterface {
                static parse(payload) {
                    return 'Implemented';
                }
            }
            expect(() => new ParserWithCanParseMethodNotImplemented()).toThrow(
                new TypeError("Must override method canParse")
            );

            class ParserWithParseMethodNotImplemented extends EntryDateParserInterface {
                static canParse(payload) {
                    return 'Implemented';
                }
            };
            expect(() => new ParserWithParseMethodNotImplemented()).toThrow(
                new TypeError("Must override method parse")
            );
        });

        it("allows instantiation when all abstract methods are overridden", () => {
            class CompleteParser extends EntryDateParserInterface {
                static canParse(payload) {
                    return 'Implemented';
                }

                static parse(payload) {
                    return 'Implemented';
                }
            };
            expect(() => new CompleteParser()).not.toThrow();
        });

        it("abstract methods throw 'Not implemented' error if called directly", () => {
            expect(() => EntryDateParserInterface.canParse()).toThrow(
                new Error('Not implemented')
            );
            expect(() => EntryDateParserInterface.parse()).toThrow(
                new Error('Not implemented')
            );
        });

        it("its static methods works properly when overridden", () => {
            class WorkingParser extends EntryDateParserInterface {
                static canParse(payload) {
                    return `The canParse payload is: ${payload}`;
                }

                static parse(payload) {
                    return `The parse payload is: ${payload}`;
                }
            };

            const canparsePayload = 'canparse test';
            const parsePayload = 'parse test';

            expect(WorkingParser.canParse(canparsePayload)).toBe(
                `The canParse payload is: ${canparsePayload}`
            );
            expect(WorkingParser.parse(parsePayload)).toBe(
                `The parse payload is: ${parsePayload}`
            );      

        });
    });
});