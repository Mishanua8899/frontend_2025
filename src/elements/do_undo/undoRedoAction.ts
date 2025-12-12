const COPY_LIMIT = 50;
export class UndoStack {
    private past: { state: any }[];
    private future: { state: any }[];

    constructor() {
        this.past = [];
        this.future = [];
    }

    // ➕ Сохранить состояние
    push(state: any) {
        if (this.past.length < COPY_LIMIT) {
            this.past.push({ state: JSON.parse(JSON.stringify(state)) });
        }
        else {
            this.past.shift()
            this.past.push({ state: JSON.parse(JSON.stringify(state)) });
        }
        this.future.length = 0;
    }

    // ⬅️ Получить предыдущее состояние
    undo(): any | null {
        if (this.past.length < 2) return null;

        const currentState = this.past.pop();
        if (currentState) {
            this.future.unshift(currentState);
            return this.past[this.past.length - 1]?.state || null;
        }
        return null;
    }

    // ➡️ Получить следующее состояние
    redo(): any | null {
        const nextState = this.future.shift();
        if (nextState) {
            this.past.push(nextState);
            return nextState.state;
        }
        return null;
    }

    // 📗 Можем ли отменить?
    get undoAvailable(): boolean { return this.past.length > 1; }

    // 📘 Можем ли повторить?
    get redoAvailable(): boolean { return this.future.length > 0; }

    // 🧹 Очистить историю
    clear() {
        const currentState = this.past[this.past.length - 1];
        this.past.length = 0;
        this.future.length = 0;
        if (currentState) {
            this.past.push(currentState);
        }
    }

    get pastArr() {
        return this.past
    }

    get futureArr() {
        return this.future
    }

    // Получить текущее состояние
    /* getCurrentState(): any {
         return this.past[this.past.length - 1]?.state || null;
     }*/
}