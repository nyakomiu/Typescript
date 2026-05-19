class User {
    public static userName: string;

    private surname: string;

    protected age: number;

    constructor(name: string, surname: string, age: number) {
        User.userName = name;
        this.surname = surname;
        this.age = age;
    }

    public setAge(age: number): void {
        this.age = age;
    }

    public getAge(): number {
        return this.age;
    }
}