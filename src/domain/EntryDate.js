export class EntryDate {
    #year;
    #month;
    #day;
    #dateObject;

    constructor(year, month, day) {
        this.#year = year;
        this.#month = this.#validateMonth(month) - 1;
        this.#day = this.#validateDay(this.#year, this.#month, day);
        this.#dateObject = this.#createDateObject(this.#year, this.#month, this.#day);
    }

    #validateMonth(month) {
        if (month < 1 || month > 12) {
            throw new Error("Invalid month");
        } else {
            return month;
        }
    }

    #validateDay(year, month, day) {
        const date = new Date(year, month + 1, 0);
        const lastDay = date.getDate();
        if (day < 1 || day > lastDay) {
            throw new Error("Invalid day");
        } else {
            return day;
        }
    }

    #createDateObject(year, month, day) {
        return new Date(year, month, day);
    }

    getDate() {
        return this.#dateObject;
    };

    getDay() {
        return this.#day;
    }

    getStartOfMonth() {
        return new Date(this.#year, this.#month, 1);
    }

    getLastDayOfMonth() {
        return new Date(this.#year, this.#month + 1, 0).getDate();
    }

    // TODO: It may change based on pro-rata math requirements
    getDaysLeftInTheMonth() {
        const lastDay = this.getLastDayOfMonth();
        return lastDay - this.#day;
    }
}