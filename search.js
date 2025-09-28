const API = require('./mock-api');
// To count the matches, call API.countMatches(term) where term is the search term

const EventEmitter = require('events');

class Search extends EventEmitter {
    constructor() {
        super();
    }

    async searchCount(term) {
        if (typeof term === 'undefined') {
            this.emit("SEARCH_ERROR", { message: "INVALID_TERM" });
            return;
        }

        this.emit("SEARCH_STARTED", term);

        try {
            const count = await API.countMatches(term);
            this.emit("SEARCH_SUCCESS", { count, term });
        } catch (error) {
            this.emit("SEARCH_ERROR", { message: error.message, term });
        }
    }
}

module.exports = Search;