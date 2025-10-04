let answerNode = document.querySelector(`#answer`);
let checkNode = document.querySelector(`#check`);
let resultNode = document.querySelector(`#result`);
let pageNode = document.querySelector(`#page`);

let correctWord = 'dog'
let currentWord = ''
let attemptsCounter = 0

// кнопки с буквами
let a = document.querySelector(`#a`);
let b = document.querySelector(`#b`);
let c = document.querySelector(`#c`);
let d = document.querySelector(`#d`);
let e = document.querySelector(`#e`);
let f = document.querySelector(`#f`);
let g = document.querySelector(`#g`);
let h = document.querySelector(`#h`);
let i = document.querySelector(`#i`);
let j = document.querySelector(`#j`);
let k = document.querySelector(`#k`);
let l = document.querySelector(`#l`);
let m = document.querySelector(`#m`);
let n = document.querySelector(`#n`);
let o = document.querySelector(`#o`);
let p = document.querySelector(`#p`);
let q = document.querySelector(`#q`);
let r = document.querySelector(`#r`);
let s = document.querySelector(`#s`);
let t = document.querySelector(`#t`);
let u = document.querySelector(`#u`);
let v = document.querySelector(`#v`);
let w = document.querySelector(`#w`);
let x = document.querySelector(`#x`);
let y = document.querySelector(`#y`);
let z = document.querySelector(`#z`);

// Клик по кнопкам с буквами
a.addEventListener(`click`, function () {});
b.addEventListener(`click`, function () {});
c.addEventListener(`click`, function () {});
d.addEventListener(`click`, function () {
    currentWord = 'd'
    answerNode.textContent += currentWord
    d.classList.add('disabled')
});
e.addEventListener(`click`, function () {});
f.addEventListener(`click`, function () {});
g.addEventListener(`click`, function () {
    currentWord = 'g'
    answerNode.textContent += currentWord
    g.classList.add('disabled')
});
h.addEventListener(`click`, function () {});
i.addEventListener(`click`, function () {});
j.addEventListener(`click`, function () {});
k.addEventListener(`click`, function () {});
l.addEventListener(`click`, function () {});
m.addEventListener(`click`, function () {});
n.addEventListener(`click`, function () {});
o.addEventListener(`click`, function () {
    currentWord = 'o'
    answerNode.textContent += currentWord
    o.classList.add('disabled')
});
p.addEventListener(`click`, function () {});
q.addEventListener(`click`, function () {});
r.addEventListener(`click`, function () {});
s.addEventListener(`click`, function () {});
t.addEventListener(`click`, function () {});
u.addEventListener(`click`, function () {});
v.addEventListener(`click`, function () {});
w.addEventListener(`click`, function () {});
x.addEventListener(`click`, function () {});
y.addEventListener(`click`, function () {});
z.addEventListener(`click`, function () {});

checkNode.addEventListener(`click`, function () {
    if(answerNode.textContent === correctWord){
        resultNode.textContent = 'Правильно!'
    }
    else{
        resultNode.textContent = 'Неправильно!'
        attemptsCounter++
        answerNode.textContent = ''
        d.classList.remove('disabled')
        g.classList.remove('disabled')
        o.classList.remove('disabled')
    }

    if(attemptsCounter === 3){
        attemptsCounter = 0
        alert('Перезагрузите страницу!')
        pageNode.style.display = "none"
    }
});

