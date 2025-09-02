let main = (...args: string[]): number => {
    console.log('hello, world');
    for (let i in args) {
        console.log(i);
    }

    return 8;
}

let greeting = (): void => {
    for (let i: number = 0; i < 3; i++) {
        let test = main();
        console.log(test);
    }
}
