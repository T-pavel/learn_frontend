const runAButton = document.querySelector('.run-a');
const runBButton = document.querySelector('.run-b');
const runCButton = document.querySelector('.run-c');
const clearLogButton = document.querySelector('.clear-log');
const logList = document.querySelector('.log');

function addLog(message) {
  const item = document.createElement('li');
  item.textContent = message;
  logList.append(item);
}

runAButton.addEventListener('click', () => {
  addLog('A: sync 1');

  setTimeout(() => {
    addLog('A: timeout');
  }, 0);

  Promise.resolve().then(() => {
    addLog('A: promise');
  });

  queueMicrotask(() => {
    addLog('A: microtask');
  });

  addLog('A: sync 2');
});

runBButton.addEventListener('click', () => {
  addLog('B: sync');

  setTimeout(() => {
    addLog('B: timeout 1');

    Promise.resolve().then(() => {
      addLog('B: promise inside timeout');
    });
  }, 0);

  Promise.resolve().then(() => {
    addLog('B: promise 1');

    setTimeout(() => {
      addLog('B: timeout inside promise');
    }, 0);
  });
});

runCButton.addEventListener('click', () => {
  addLog('C: start');

  setTimeout(() => {
    addLog('C: timeout');
  }, 0);

  const startedAt = performance.now();

  while (performance.now() - startedAt < 500) {
    // Намеренно блокируем главный поток для демонстрации event loop.
  }

  addLog('C: heavy task finished');
});

clearLogButton.addEventListener('click', () => {
  logList.replaceChildren();
});
