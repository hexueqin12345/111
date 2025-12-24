
window.addEventListener('load', function () {
    const lunbo = document.querySelector(".mylunbo");
    const arrowl = document.querySelector(".arrow-l");
    const arrowr = document.querySelector(".arrow-r");

    var num = 0;  
    var circle = 0; 
    var flag = true; 
    //1、右侧按钮，左侧按钮
    lunbo.addEventListener('mouseenter', function () {
        arrowl.style.display = 'block';
        arrowr.style.display = 'block';
        clearInterval(timer); 
    });
    lunbo.addEventListener('mouseleave', function () {
        arrowl.style.display = 'none';
        arrowr.style.display = 'none';
        timer = setInterval(function () {
            arrowr.click();
        }, 2000);
    });

    //2、创建小圆点
    const ul = lunbo.querySelector("ul");
    const ol = lunbo.querySelector("ol");
    for (let i = 0; i < ul.children.length; i++) {  
        let li = document.createElement("li");
        li.setAttribute('index', i); 
        ol.appendChild(li);
        //3、添加小圆圈点击事件
        li.onclick = function () {
            for (let i = 0; i < ol.children.length; i++) {
                ol.children[i].className = '';
            }
            this.className = 'current';
            //4、小圆圈动画
            let lunbowidth = lunbo.offsetWidth;
            let index = this.getAttribute('index');
            num = circle = index;  
            animate(ul, -index * lunbowidth); 
        }
    }

    //5、克隆子元素-->ABCDA，此时最后一张图为第一张图的复制！！
    let child = ul.children[0].cloneNode(true);
    ul.appendChild(child);
    ol.children[0].className = 'current';
    //6、右侧按钮点击事件
    arrowr.addEventListener('click', function () {
        if (flag) {
            flag = false; 
            if (num == ul.children.length - 1) {
                ul.style.left = 0;  
                num = 0;  
            }
            num++;
            animate(ul, -num * lunbo.offsetWidth, function () {
                flag = true;  
            });
            circle++;
            if (circle == ol.children.length)  
                circle = 0;
            setCurrent();
        }
    })
    //7、左侧点击事件
    arrowl.addEventListener('click', function () {
        if (flag) {
            flag = false;
            if (num == 0) {
                num = ul.children.length - 1; 
                ul.style.left = -num * lunbo.offsetWidth + 'px';  
            }
            num--;
            animate(ul, -num * lunbo.offsetWidth, function () {
                flag = true;
            });
            circle--;
            if (circle == -1) 
                circle = ol.children.length - 1;
            setCurrent();
        }
    });
    var timer = setInterval(function () {
        arrowr.click();
    }, 2000);
    function setCurrent() {
        for (let i = 0; i < ol.children.length; i++) {
            ol.children[i].className = '';
        }
        ol.children[circle].className = 'current';
    }

    function animate(obj,length,callback){
        clearInterval(obj.timer);
        obj.timer=setInterval(function(){
            var step=(length-obj.offsetLeft)/10; 
            step=step>0 ? Math.ceil(step) : Math.floor(step);
            if(obj.offsetLeft==length){
                clearInterval(obj.timer);
                if(callback)
                    callback();
            }
                obj.style.left=obj.offsetLeft+step+'px';
            },15);
    }
})