
# Anmol Gajbhiye - Personal Resume Portfolio

A responsive personal portfolio website built using HTML, CSS,
JavaScript and Python, with automated deployment using AWS.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Python
- Git and GitHub
- AWS CodeBuild
- Amazon S3
- Amazon CloudFront

## Website Sections
- About Me
- Technical Skills
- Projects
- Internship Experience
- Achievements
- Education
- Contact Information

## CI/CD Architecture

GitHub → AWS CodeBuild → Python Validation → Private Amazon S3 → CloudFront

## Deployment Workflow
1. Source code is maintained in GitHub.
2. AWS CodeBuild retrieves the latest code.
3. Python validates the website files.
4. CodeBuild uploads the website to S3.
5. CloudFront delivers the website securely.

## Run Validation

    python validate.py

## Author
Anmol Gajbhiye
