import { EntryDate } from "../../../src/domain/entry-date/EntryDate.js";

describe("EntryDate:", () => {

    beforeEach(() => {}),

    describe("its instance, ", () => {
        
        it("exists", () => {
            expect(EntryDate).toBeDefined();
        });

        it("can be instantiated", () => {
            const entryDateInstance = new EntryDate(2026, 1, 11);
            expect(entryDateInstance).toBeInstanceOf(EntryDate);
        });

        it("throws error for invalid day (through its private method #validateDay)", () => {
            expect(() => new EntryDate(2026, 2, -1)).toThrow();
            expect(() => new EntryDate(2026, 2, 0)).toThrow();
            expect(() => new EntryDate(2026, 2, 29)).toThrow();
            expect(() => new EntryDate(2026, 1, 32)).toThrow();
            expect(() => new EntryDate(2026, 4, 31)).toThrow();
        });

        it("throws error for invalid month (through its private method #validateDay)", () => {
            expect(() => new EntryDate(2026, -1, 11)).toThrow();
            expect(() => new EntryDate(2026, 0, 11)).toThrow();
            expect(() => new EntryDate(2026, 13, 11)).toThrow();
        });

    });

    describe("its getDate method, ", () => {
        it("returns a Date object", () => {
            const entryDateInstance = new EntryDate(2026, 1, 11);
            const result = entryDateInstance.getDate();
            expect(result).toBeInstanceOf(Date);
        });

        it("returns the correct date for valid inputs", () => {
            const entryDateInstance = new EntryDate(2026, 1, 11);
            const result = entryDateInstance.getDate();
            expect(result.getFullYear()).toBe(2026);
            expect(result.getMonth()).toBe(0);
            expect(result.getDate()).toBe(11);
        });

        it("returns the correct date with different valid inputs", () => {
            const entryDateInstance = new EntryDate(2020, 12, 25);
            const result = entryDateInstance.getDate();
            expect(result.getFullYear()).toBe(2020);
            expect(result.getMonth()).toBe(11);
            expect(result.getDate()).toBe(25);
        });
    });

    describe("its getDay method, ", () => {
        it("returns the correct day", () => {
            const entryDateInstance = new EntryDate(2026, 1, 11);
            const result = entryDateInstance.getDay();
            expect(result).toBe(11);
        });

        it("returns day for different valid inputs", () => {
            const entryDateInstance = new EntryDate(2020, 12, 25);
            const result = entryDateInstance.getDay();
            expect(result).toBe(25);
        });

        it("handles leap year dates", () => {
            const entryDateInstance = new EntryDate(2020, 2, 29);
            const result = entryDateInstance.getDay();
            expect(result).toBe(29);
        });

    });

    describe("its getStartOfMonth method, ", () => {
        it("returns the correct start of month date", () => {
            const entryDateInstance = new EntryDate(2026, 1, 11);
            const result = entryDateInstance.getStartOfMonth();
            expect(result.getFullYear()).toBe(2026);
            expect(result.getMonth()).toBe(0);
            expect(result.getDate()).toBe(1);
        });

        it("returns start of month for different valid inputs", () => {
            const entryDateInstance = new EntryDate(2020, 12, 25);
            const result = entryDateInstance.getStartOfMonth();
            expect(result.getFullYear()).toBe(2020);
            expect(result.getMonth()).toBe(11);
            expect(result.getDate()).toBe(1);
        });
    });

    describe("its getLastDayOfMonth method, ", () => {
        it("returns the correct last day of month", () => {
            const entryDateInstance = new EntryDate(2026, 1, 11);
            const result = entryDateInstance.getLastDayOfMonth();
            expect(result).toBe(31);
        });

        it("returns the correct last day of month", () => {
            const entryDateInstance = new EntryDate(2026, 4, 11);
            const result = entryDateInstance.getLastDayOfMonth();
            expect(result).toBe(30);
        });

        it("returns last day of month for different valid inputs", () => {
            const entryDateInstance = new EntryDate(2020, 2, 25);
            const result = entryDateInstance.getLastDayOfMonth();
            expect(result).toBe(29);
        });
    });

    describe("its getDaysLeftInTheMonth method, ", () => {
        it("returns the correct days left in the month", () => {
            const entryDateInstance = new EntryDate(2026, 1, 11);
            const result = entryDateInstance.getDaysLeftInTheMonth();
            expect(result).toBe(20);
        });

        it("returns days left in the month for different valid inputs", () => {
            const entryDateInstance = new EntryDate(2020, 2, 25);
            const result = entryDateInstance.getDaysLeftInTheMonth();
            expect(result).toBe(4);
        });

        it("return 0 days left when it's the last day of the month", () => {
            const entryDateInstance = new EntryDate(2020, 2, 29);
            const result = entryDateInstance.getDaysLeftInTheMonth();
            expect(result).toBe(0);
        });

        it("returns the total numer of days in the month when it's the first day", () => {
            const entryDateInstance = new EntryDate(2020, 2, 1);
            const result = entryDateInstance.getDaysLeftInTheMonth();
            expect(result).toBe(28);
        });
    });
    
});