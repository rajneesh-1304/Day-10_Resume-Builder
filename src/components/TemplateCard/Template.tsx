import React from "react";
import './template.css';

const Template = (data : any) => {
  console.log(data)
  return (
    <div id="template" className="mainn">
      <div className="left">
        <div className="profile_image">
          <img
            src="https://img.freepik.com/premium-photo/corporate-portrait-smile-with-business-man-office-start-professional-career-as-intern-company-confident-happy-formal-employee-suit-workplace-administration-job_590464-381612.jpg?semt=ais_hybrid&w=740&q=80"
            alt="" height="300px"
          />
        </div>
        <div className="contact">
          <h2>Contact:</h2>
          <p>
            {data?.data.phone}
          </p>
        </div>
        <div className="skills">
            <h2>Skills:</h2>
            <div>{data?.data.skills}</div>
        </div>
        <div className="socialLinks">
            <h2>Social Links:</h2>
            <div>
                <a href={data?.data.sociallinks}>Linkedin</a>
            </div>
        </div>
        
        
      </div>

      <div className="right">
        <div className="name">
            <h1>{data?.data.name}</h1>
        </div>
        <div className="email">
            <h3>Email: {data?.data.email}</h3>
            <h3>Phone: {data?.data.phone}</h3>
        </div>
        <div className="education">
            <h2>Education</h2>
            <div>
                <p>{data?.data.education}</p>
            </div>
        </div>
        <div className="summary">
          <h2>Professional Summary</h2>
          <p>
            {data?.data.summary}
          </p>
        </div>
        
      </div>

    </div>
  );
};

export default Template;
