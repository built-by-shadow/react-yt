import Card from './Components/Card'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://imgs.search.brave.com/ZyNDsok-KqN5jBJ5XqiFz-Ja9ltWWIzEKh_m1aWyc-M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE2LzEx/L05ldy1Hb29nbGUt/TG9nby00OTd4NTAw/LmpwZw",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/jt9hC98KRdB0PUz42O-lzaw4gWoKKsLpJJU0c-SPh18/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/YnJhbmRmZXRjaC5p/by9pZGNobWJvSEVa/L3cvNDAwL2gvNDAw/L3RoZW1lL2Rhcmsv/aWNvbi5qcGVnP2M9/MWJ4aWQ2NE11cDdh/Y3pld1NBWU1YJnQ9/MTc2MTE4NDA5Njgw/NQ",
    name: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/pw-iFxvWWPNXLVEcHxz-QiyqdZatr91Zby9NXatuKQ0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE2LzEw/L0FtYXpvbi1sb2dv/LW1lYW5pbmctNTAw/eDI1MC5qcGc",
    name: "Amazon",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/UZ_G8jMjP5FjZzXRlqzQNX7DTdy-hruxBsROp74c8l0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tdmVj/dG9yL21ldGEtY29t/cGFueS1sb2dvXzI2/NTMzOS02NjcuanBn/P3NlbXQ9YWlzX2h5/YnJpZCZ3PTc0MCZx/PTgw",
    name: "Meta",
    datePosted: "1 week ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hour",
    location: "Pune, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/UHQUF33eEe6hMSgIl-O7xZpx8f92Ui_upUJypgGtQPo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE2LzEw/L0FwcGxlLUxvZ28t/NTAweDI4MS5qcGc",
    name: "Apple",
    datePosted: "10 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/lPlgd2xkgzqxivxTcOUN9Ph6xjIGD0TbPBr5GMMe4lw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bG9nb2pveS5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMjMx/MDMxMTU0NjAyLzIw/MTYtbmV0ZmxpeC1s/b2dvLTYwMHgzMTku/cG5n",
    name: "Netflix",
    datePosted: "4 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Remote, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/yB43nIBeB83M1-iNuVfTuHi9vgX-evabqBHGHyw4HmQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/YnJhbmRmZXRjaC5p/by9pZFhvajVEdUNF/L3cvNDAwL2gvNDAw/L3RoZW1lL2Rhcmsv/aWNvbi5qcGVnP2M9/MWJ4aWQ2NE11cDdh/Y3pld1NBWU1YJnQ9/MTc2NTk0NjE0MjEx/Nw",
    name: "NVIDIA",
    datePosted: "2 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/TR7WzA_cGMOoJNm1DMriADYFNwzsVQj6ot0Q9jlsclQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/YnJhbmRmZXRjaC5p/by9pZF9Lc3lLN0o5/L3cvNDAwL2gvNDAw/L3RoZW1lL2Rhcmsv/aWNvbi5wbmc_Yz0x/YnhpZDY0TXVwN2Fj/emV3U0FZTVgmdD0x/NjY3NTYwNzA5MzAz",
    name: "Adobe",
    datePosted: "6 days ago",
    post: "Frontend Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$42/hour",
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/SXtAhQmgOYqLYcvYrGjM1kM4aOZocwy2lqkabJcw4Ag/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzYxLzEvb3JhY2xl/LWxvZ28tcG5nX3Nl/ZWtsb2dvLTYxNDM5/OS5wbmc",
    name: "Oracle",
    datePosted: "8 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$58/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/DilnaJFOQal_Jp6Y97pLx9V89TQW3A3KdKf6TM-b7Xk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kMXlq/am5weDBwNTNzOC5j/bG91ZGZyb250Lm5l/dC9zdHlsZXMvbG9n/by10aHVtYm5haWwv/czMvMTIyMDE1L3Vu/dGl0bGVkLTFfODQu/cG5nP2l0b2s9NnlY/NG9PTHU",
    name: "IBM",
    datePosted: "10 weeks ago",
    post: "Python Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$38/hour",
    location: "Chennai, India"
  }
];

  return (
    <div  className='parent'>
      
      {jobOpenings.map(function(elem,idx){
        
        return <div key={idx}>
          <Card company={elem.name} logo={elem.brandLogo} post={elem.post} posted={elem.datePosted} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} loc={elem.location} />
        </div>
      })}

    </div>
  )
}

export default App
