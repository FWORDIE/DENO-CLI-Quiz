const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

let counterSync: number = 0;
let counterAsync: number = 0;

const doSomethingInSync = () => {
  delay(1000);
  counterSync++;
  console.log("Non async: ", counterSync);
};

const doThingsInSync = () => {
  doSomethingInSync();
  doSomethingInSync();
  doSomethingInSync();
};

doThingsInSync(); // Does wait in between each function, just goes

const doSomethingInAsync = async () => {
  await delay(1000);
  counterAsync++;
  console.log("async: ", counterAsync);
};

const doThingsInAsync = async () => {
  await doSomethingInAsync();
  await doSomethingInAsync();
  await doSomethingInAsync();
};

doThingsInAsync(); // Waits for each to finish before moving on
