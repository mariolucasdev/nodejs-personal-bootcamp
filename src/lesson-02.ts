function wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

async function getUser(): Promise<string> {
    await wait(1000);

    return 'Mário';
}

async function getProducts(): Promise<string[]> {
    await wait(2000);

    return ['Notebook', 'Mouse', 'Teclado'];
}

async function main(): Promise<void> {
    console.time('request');

    // const user = await getUser();
    // const products = await getProducts();
    
    const [user, products] = await Promise.all([
        getUser(),
        getProducts()
    ])

    console.timeEnd('request');

    console.log(user);
    console.log(products);
}

main();
    