import React from "react";
import './template3.css';

const Template = (data:any) => {
  return (
    <div id="template3" className="mainn3">
      <div className="lefttt">
         <div className="nameee">
            <h3>{data.data.name} </h3>
        </div>
        
        

        <div className="profile_imageee">
          <img
            src="https://img.freepik.com/premium-photo/corporate-portrait-smile-with-business-man-office-start-professional-career-as-intern-company-confident-happy-formal-employee-suit-workplace-administration-job_590464-381612.jpg?semt=ais_hybrid&w=740&q=80"
            alt="" height="300px"
          />
        </div>
        <div className="educationnn">
            <h3>Education:</h3>
            <div>
                <p>{data?.data.education}</p>
            </div>
        </div>
        
        <div className="contacttt">
          <h3>Contact:</h3>
          <p>
            {data?.data.phone}
          </p>
        </div>
        
        
        
      </div>

      <div className="righttt">
        <div className="emailll">
            <p>Email: {data?.data.email}</p>
            <p>Phone: {data?.data.phone}</p>
        </div>
       
        <div className="summaryyy">
          <h3>Professional Summary:</h3>
          <p>
            {data?.data.summary}
          </p>
        </div>
        <div className="skillsss">
            <h3>Skills:</h3>
            <div>{data?.data.skills}</div>
        </div>
        <div className="sociallinksss">
            <h3>Social Links:</h3>
            <div>
                <a href={data?.data.sociallinks}>Linkedin</a>
            </div>
        </div>
        
      </div>

    </div>
  );
};

export default Template;
