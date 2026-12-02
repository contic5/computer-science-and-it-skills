import './style.css'
import heroImg from './assets/hero.png'
import typescriptLogo from './assets/typescript.svg'
import viteLogo from './assets/vite.svg'
import get_data from './read_excel';

function custom_sort(a:any,b:any):number
{
  const category_comparison=b["Category"].localeCompare(a["Category"]);
  if(category_comparison!=0)
  {
    return category_comparison;
  }

  const subcategory_comparison=a["Subcategory"].localeCompare(b["Subcategory"]);
  if(subcategory_comparison!=0)
  {
    return subcategory_comparison;
  }
 
  return a["Skill"].localeCompare(b["Skill"]);
}
async function setup()
{
  skill_arr=await get_data("src/results/Analyzed Skills Stable.xlsx","Results");
  console.log(skill_arr);
  skill_arr=skill_arr.sort((a,b)=>custom_sort(a,b));
  console.log(skill_arr);

  let new_accordion_holder=null;
  let new_accordion=null;
  let last_subcategory="";

  for(let skill of skill_arr)
  {
    if(skill.Subcategory!=last_subcategory)
    {
      new_accordion_holder=document.createElement("div");
      new_accordion_holder.classList.add("new_accordion_holder","rounded");

      let h3=document.createElement("h3");
      new_accordion_holder.appendChild(h3);
      h3.innerHTML=skill.Subcategory;

      new_accordion=document.createElement("div");
      new_accordion_holder.appendChild(new_accordion);
      new_accordion.classList.add("accordion");

      if(skill.Category=="IT")
      {
        document.getElementById("it_skills")?.appendChild(new_accordion_holder);
        new_accordion_holder.classList.add("it_skill");
      }
      else
      {
        document.getElementById("computer_science_skills")?.appendChild(new_accordion_holder);
        new_accordion_holder.classList.add("computer_science_skill");
      }

      last_subcategory=skill.Subcategory;
    }
    //Create details accordion item
    let skill_details=document.createElement("details");
    skill_details.classList.add("accordion-item");
    new_accordion?.appendChild(skill_details);

    //Create summary accordion header
    let skill_header=document.createElement("summary");
    skill_details.appendChild(skill_header);
    skill_header.classList.add("accordion-header");

    //Add short explanation to accordion head
    skill_header.innerHTML=`${skill.Skill}: ${skill.Short_Explanation}`;

    //Manually add open_svg to accordion header
    let open_svg='<svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>';
    skill_header.innerHTML+=open_svg;

    //Create skill body
    let skill_body=document.createElement("div");
    skill_details.appendChild(skill_body);
    skill_body.classList.add("accordion-body");
    
    //Add long explanation to accordion body
    let explanation_p=document.createElement("p");
    skill_body.appendChild(explanation_p);
    explanation_p.innerHTML=skill.Long_Explanation;

    //Create paragraph saying there are jobs
    let jobs_using_skill_h4=document.createElement("h4");
    skill_body.appendChild(jobs_using_skill_h4);
    jobs_using_skill_h4.innerHTML=`
    Jobs using ${skill.Skill}`;

    //Create an unordered list that contains each job that uses skill
    let jobs=skill.Jobs.split(",");
    let jobs_ul=document.createElement("ul");
    skill_body.appendChild(jobs_ul);
    for(let job of jobs)
    {
      let job_li=document.createElement("li");
      job_li.innerHTML=job;
      jobs_ul.appendChild(job_li);
    }

    
  }
}

let skill_arr:any[]=[]; 
setup();