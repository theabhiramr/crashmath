var question_titles = {
    
};
var question_likes = {
    
};
var question_dislikes = {
    
};
var question_rates = {
    
};
var question_topics = {
    
};
var question_ids;
var random, random2, element, count;
var current_question_ids = [];
var max_page_number;
var current_page_number = 1;
var active_question_filters = [];


function init(){
    question_ids = Object.keys(question_titles)
    if (question_ids.length%12 == 0) {
        max_page_number = parseInt(question_ids.length/12)
    } else {
        max_page_number = parseInt(question_ids.length/12)+1
    }
    setCurrentIDs(0,12);
    setQuestions();
    document.querySelector(".left-arrow").style.display = "none";
    if (max_page_number < 2) {
        document.querySelector(".right-arrow").style.display = "none";
    }
    document.querySelector(".left-arrow").addEventListener("click", function(){
        current_page_number -= 1;
        if(current_page_number == 1){
            document.querySelector(".left-arrow").style.display = "none";
        }
        document.querySelector(".right-arrow").style.display = "inline-block";
        setQuestions();
    });
    document.querySelector(".right-arrow").addEventListener("click", function(){
        current_page_number += 1;
        if(current_page_number == max_page_number){
            document.querySelector(".right-arrow").style.display = "none";
        }
        document.querySelector(".left-arrow").style.display = "inline-block";
        setQuestions();
    });
}

function setQuestions(){
    setCurrentIDs(12*(current_page_number-1), 12*current_page_number);
    setQuestionTitles();
    setQuestionLikes();
    setQuestionDislikes();
    setQuestionRates();
    setQuestionTopics();
    setQuestionPageNumber();
}

function setCurrentIDs(min, max){
    current_question_ids = []
    for (min;min < max; min++) {
        try {
            if (question_ids[min]==undefined) {
                break;
            }
            current_question_ids.push(question_ids[min]);
        } catch{
            break;
        }
    }
}

function setQuestionTitles(){
    count = 0;
    element = document.querySelectorAll(".question_list > li > span > p");
    for(let i of element){
        if(current_question_ids.length > count){
            random  = question_titles[current_question_ids[count]];
            i.innerHTML = random;
            i.style.display = "inline-block";
            i.name = current_question_ids[count];
            i.addEventListener("click", () =>{
              random = `./question/question.html?id=${i.name}`
              window.location.href = random;
            });
        }else{
            i.style.display = "none";
        }
        count += 1;
    }
}

function setQuestionLikes(){
    element = document.querySelectorAll(".question_like_amount");
    count = 0;
    for(like_element of element){
        if(current_question_ids.length > count){
            random = question_likes[current_question_ids[count]];
            random = "&#10004; "+random;
            like_element.innerHTML = random;
            like_element.style.display = "block";
        }else{
            like_element.style.display = "none";
        }
        count += 1;
    }
}

function setQuestionDislikes(){
    element = document.querySelectorAll(".question_dislike_amount");
    count = 0;
    for(dislike_element of element){
        if(current_question_ids.length > count){
            random = question_dislikes[current_question_ids[count]];
            random = "&#10006; "+random;
            dislike_element.innerHTML = random;
            dislike_element.style.display = "block";
        }else{
            dislike_element.style.display = "none";
        }
        count += 1;
    }
}

function setQuestionRates(){
    element = document.querySelectorAll(".acceptance_rate");
    count = 0;
    for(acceptance_element of element){
        if(current_question_ids.length > count){
            random = question_rates[current_question_ids[count]];
            random = random+"%";
            acceptance_element.innerHTML = random;
            acceptance_element.style.display = "block";
        }else{
            acceptance_element.style.display = "none";
        }
        count += 1;
    }
}

function setQuestionTopics(){
    element = document.querySelectorAll(".question_topic");
    count = 0;
    for(topic of element){
        if(current_question_ids.length > count){
            random = question_topics[current_question_ids[count]];
            topic.innerHTML = random;
            topic.style.display = "block";
        }else{
            topic.style.display = "none";
        }
        count += 1;
    }
}

function setQuestionPageNumber(){
    random = String(current_page_number)+"/"+String(max_page_number);
    document.querySelector(".questions_page_number").innerHTML = random;
}

function setQuestionsIDs(){
    question_ids = Object.keys(question_titles);
    var new_list = [];
    if(active_question_filters.length > 0){
        for (let index = 0; index < question_ids.length; index++) {
            for (let i = 0; i < active_question_filters.length; i++) {
                if(question_topics[question_ids[index]] == active_question_filters[i]){
                    new_list.push(question_ids[index]);
                }
            }       
        }
        question_ids = new_list;
    }
    current_page_number = 1;
    if (question_ids.length%12 == 0) {
        max_page_number = parseInt(question_ids.length/12)
    } else {
        max_page_number = parseInt(question_ids.length/12)+1
    }
    document.querySelector(".left-arrow").style.display = "none";
    if (max_page_number < 2) {
        document.querySelector(".right-arrow").style.display = "none";
    }else{
        document.querySelector(".right-arrow").style.display = "inline-block";
    }
    setQuestions();
}

var style = document.createElement('style');
style.setAttribute("id","multiselect_dropdown_styles");
style.innerHTML = `
.multiselect-dropdown{
  display: inline-block;
  padding: 2px 5px 0px 5px;
  border-radius: 8px;
  border: solid 1px #ced4da;
  background-color: white;
  position: relative;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23343a40' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right .75rem center;
  background-size: 16px 12px;
  width: 200px;
  margin-top: 10px;
  margin-bottom: 10px;
}
.multiselect-dropdown span.optext, .multiselect-dropdown span.placeholder{
  margin-right:0.5em; 
  margin-bottom:2px;
  padding:1px 0; 
  border-radius: 4px; 
  display:inline-block;
}
.multiselect-dropdown span.optext{
  background-color:lightgray;
  padding:1px 0.75em; 
}
.multiselect-dropdown span.optext .optdel {
  float: right;
  margin: 0 -6px 1px 5px;
  font-size: 0.7em;
  margin-top: 2px;
  cursor: pointer;
  color: #666;
}
.multiselect-dropdown span.optext .optdel:hover { color: #c66;}
.multiselect-dropdown span.placeholder{
  color:#ced4da;
}
.multiselect-dropdown-list-wrapper{
  box-shadow: gray 0 3px 8px;
  z-index: 100;
  padding:2px;
  border-radius: 4px;
  border: solid 1px #ced4da;
  display: none;
  margin: -1px;
  position: absolute;
  top:0;
  left: 0;
  right: 0;
  background: white;
}
.multiselect-dropdown-list-wrapper .multiselect-dropdown-search{
  margin-bottom:5px;
}
.multiselect-dropdown-list{
  padding:2px;
  height: 15rem;
  overflow-y:auto;
  overflow-x: hidden;
}
.multiselect-dropdown-list::-webkit-scrollbar {
  width: 6px;
}
.multiselect-dropdown-list::-webkit-scrollbar-thumb {
  background-color: #bec4ca;
  border-radius:3px;
}

.multiselect-dropdown-list div{
  padding: 5px;
  content: "false";
}
.multiselect-dropdown-list input{
  height: 1.15em;
  width: 1.15em;
  margin-right: 0.35em;  
}
.multiselect-dropdown-list div.checked{
    content: "true";
}
.multiselect-dropdown-list div:hover{
  background-color: #ced4da;
}
.multiselect-dropdown span.maxselected {width:100%;}
.multiselect-dropdown-all-selector {border-bottom:solid 1px #999;}
`;
document.head.appendChild(style);

function MultiselectDropdown(options){
  var config={
    search:true,
    height:'15rem',
    placeholder:'select',
    txtSelected:'selected',
    txtAll:'All',
    txtRemove: 'Remove',
    txtSearch:'search',
    ...options
  };
  function newEl(tag,attrs){
    var e=document.createElement(tag);
    if(attrs!==undefined) Object.keys(attrs).forEach(k=>{
      if(k==='class') { Array.isArray(attrs[k]) ? attrs[k].forEach(o=>o!==''?e.classList.add(o):0) : (attrs[k]!==''?e.classList.add(attrs[k]):0)}
      else if(k==='style'){  
        Object.keys(attrs[k]).forEach(ks=>{
          e.style[ks]=attrs[k][ks];
        });
       }
      else if(k==='text'){attrs[k]===''?e.innerHTML='&nbsp;':e.innerText=attrs[k]}
      else e[k]=attrs[k];
    });
    return e;
  }

  
  document.querySelectorAll("select[multiple]").forEach((el,k)=>{
    
    var div=newEl('div',{class:'multiselect-dropdown',style:{width:config.style?.width??el.clientWidth+'px',padding:config.style?.padding??''}});
    el.style.display='none';
    el.parentNode.insertBefore(div,el.nextSibling);
    var listWrap=newEl('div',{class:'multiselect-dropdown-list-wrapper'});
    var list=newEl('div',{class:'multiselect-dropdown-list',style:{height:config.height}});
    var search=newEl('input',{class:['multiselect-dropdown-search'].concat([config.searchInput?.class??'form-control']),style:{width:'100%',display:el.attributes['multiselect-search']?.value==='true'?'block':'none'},placeholder:config.txtSearch});
    listWrap.appendChild(search);
    div.appendChild(listWrap);
    listWrap.appendChild(list);

    el.loadOptions=()=>{
      list.innerHTML='';
      
      if(el.attributes['multiselect-select-all']?.value=='true'){
        var op=newEl('div',{class:'multiselect-dropdown-all-selector'})
        var ic=newEl('input',{type:'checkbox'});
        op.appendChild(ic);
        op.appendChild(newEl('label',{text:config.txtAll}));
  
        op.addEventListener('click',()=>{
          op.classList.toggle('checked');
          op.querySelector("input").checked=!op.querySelector("input").checked;
          
          var ch=op.querySelector("input").checked;
          list.querySelectorAll(":scope > div:not(.multiselect-dropdown-all-selector)")
            .forEach(i=>{if(i.style.display!=='none'){i.querySelector("input").checked=ch; i.optEl.selected=ch}});
  
          el.dispatchEvent(new Event('change'));
        });
        ic.addEventListener('click',(ev)=>{
          ic.checked=!ic.checked;
        });
  
        list.appendChild(op);
      }

      Array.from(el.options).map(o=>{
        var op=newEl('div',{class:o.selected?'checked':'',optEl:o})
        var ic=newEl('input',{type:'checkbox',checked:o.selected});
        op.appendChild(ic);
        op.appendChild(newEl('label',{text:o.text}));

        op.addEventListener('click',()=>{
          op.classList.toggle('checked');
          op.querySelector("input").checked=!op.querySelector("input").checked;
          op.optEl.selected=!!!op.optEl.selected;
          el.dispatchEvent(new Event('change'));
        });
        ic.addEventListener('click',(ev)=>{
          ic.checked=!ic.checked;
        });
        o.listitemEl=op;
        list.appendChild(op);
      });
      div.listEl=listWrap;

      div.refresh=()=>{
        div.querySelectorAll('span.optext, span.placeholder').forEach(t=>div.removeChild(t));
        var sels=Array.from(el.selectedOptions);
        if(sels.length>(el.attributes['multiselect-max-items']?.value??5)){
          div.appendChild(newEl('span',{class:['optext','maxselected'],text:sels.length+' '+config.txtSelected}));          
        }
        else{
          sels.map(x=>{
            var c=newEl('span',{class:'optext',text:x.text, srcOption: x});
            if((el.attributes['multiselect-hide-x']?.value !== 'true'))
              c.appendChild(newEl('span',{class:'optdel',text:'🗙',title:config.txtRemove, onclick:(ev)=>{c.srcOption.listitemEl.dispatchEvent(new Event('click'));div.refresh();ev.stopPropagation();
              findActiveFilters();}}));

            div.appendChild(c);
          });
        }
        if(0==el.selectedOptions.length) div.appendChild(newEl('span',{class:'placeholder',text:el.attributes['placeholder']?.value??config.placeholder}));
      };
      div.refresh();
    }
    el.loadOptions();
    
    search.addEventListener('input',()=>{
      list.querySelectorAll(":scope div:not(.multiselect-dropdown-all-selector)").forEach(d=>{
        var txt=d.querySelector("label").innerText.toUpperCase();
        d.style.display=txt.includes(search.value.toUpperCase())?'block':'none';
      });
    });

    div.addEventListener('click',()=>{
        div.listEl.style.display='block';
        search.focus();
        search.select();
        findActiveFilters();
    });
    
    document.addEventListener('click', function(event) {
      if (!div.contains(event.target)) {
        listWrap.style.display='none';
        div.refresh();
      }
    });   
  });
}

window.addEventListener('load',()=>{
  MultiselectDropdown(window.MultiselectDropdownOptions);
});

function findActiveFilters(){
  element = document.querySelectorAll(".multiselect-dropdown-list div.checked");
        active_question_filters = []
        for(the_option of element){
            var str = the_option.innerHTML;
            var character_active = false;
            var new_str = "";
            for (var i = 0; i < str.length; i++) {
                if(i>1){
                    if(character_active){
                        new_str += str.charAt(i)
                    }
                    if (str.charAt(i) == ">" && str.charAt(i-1)=="l") {
                        character_active = true;
                    }
                    if (str.charAt(i+1) == "<" && character_active) {
                        character_active = false;
                        break
                    }
                } 
              }
            active_question_filters.push(new_str);   
        }
        setQuestionsIDs();
}

