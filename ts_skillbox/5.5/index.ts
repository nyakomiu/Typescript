class Stack<T = number> {
    private pegs: Record<string, T[]> = {};

    constructor(
        private sourcePeg: string = "First",
        private targetPeg: string = "Second",
        private auxiliaryPeg: string = "Third"
    ) {
        this.pegs[sourcePeg] = [];
        this.pegs[targetPeg] = [];
        this.pegs[auxiliaryPeg] = [];
    }

    addDisks(disks: T[]): void {
        this.pegs[this.sourcePeg] = [...disks];
    }

    solve(): void {
        const diskCount = this.pegs[this.sourcePeg].length;
        this.transferDisks(diskCount, this.sourcePeg, this.targetPeg, this.auxiliaryPeg);
    }

    private transferDisks(diskCount: number, from: string, destination: string, intermediate: string): void {
        if (diskCount === 0) {
            return;
        }

        this.transferDisks(diskCount - 1, from, intermediate, destination);

        const topDisk = this.pegs[from].pop();
        if (topDisk !== undefined) {
            this.pegs[destination].push(topDisk);
            console.log(`Переместить диск ${topDisk} с ${from} на ${destination}`);
        }

        this.transferDisks(diskCount - 1, intermediate, destination, from);
    }
}