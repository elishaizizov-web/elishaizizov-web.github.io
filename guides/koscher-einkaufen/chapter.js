(() => {
  const tree = document.querySelector('#tree');
  tree.querySelector("#paths").hidden = true;
  tree.querySelector("#steps").hidden = false;
  const steps = [...tree.querySelectorAll('.step')];
  const outcomes = [...tree.querySelectorAll('article')];
  const reset = tree.querySelector('#again');
  const progress = tree.querySelector('.progress');

  function display(index, finished, focus = true) {
    steps.forEach((element, i) => element.hidden = finished || i !== index);
    outcomes.forEach((element, i) => element.hidden = !finished || i !== index);
    reset.hidden = !index && !finished;
    progress.textContent = finished ? 'Unsere Empfehlung' : 'Frage ' + (index + 1) + ' von 3';
    if (focus) (finished ? outcomes[index] : steps[index].querySelector('h3')).focus();
  }
  steps.forEach((step, index) => {
    step.querySelector('h3').tabIndex = -1;
    step.querySelector('div').hidden = false;
    step.querySelectorAll('button').forEach((button, choice) => {
      button.addEventListener('click', () => {
        if (index === 2) display(choice === 0 ? 2 : 1, true);
        else if (choice === 0) display(index, true);
        else display(index + 1, false);
      });
    });
  });
  reset.addEventListener('click', () => display(0, false));
  display(0, false, false);

  document.querySelectorAll('#quiz fieldset').forEach(group => {
    const explanation = group.querySelector('.solution');
    explanation.hidden = true;
    group.querySelector('.choices').hidden = false;
    const buttons = group.querySelectorAll('button');
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        const intro = i === Number(group.dataset.answer) ? 'Genau. ' : 'Schauen wir genauer hin. ';
        group.querySelector('[role=status]').textContent = intro + explanation.textContent;
      });
    });
  });
})();
