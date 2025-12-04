from flask import Flask, request, jsonify
from flask_cors import CORS
from resume_parser import parse_resume, compare_with_job_description
import os
import re

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route('/upload-resume', methods=['POST'])
def upload_resume():
    try:
        if 'resume' not in request.files:
            return jsonify({'error': 'No resume uploaded'}), 400

        resume_file = request.files['resume']
        if resume_file.filename == '':
            return jsonify({'error': 'Empty file name'}), 400

        resume_path = os.path.join(UPLOAD_FOLDER, resume_file.filename)
        resume_file.save(resume_path)

        extracted_text = parse_resume(resume_path)
        
        # Store the resume text in a unique key based on filename
        storage_key = f'resume_{resume_file.filename}'
        
        return jsonify({
            'message': 'Resume uploaded successfully',
            'fileName': resume_file.filename,
            'storage_key': storage_key,
            'resume_text': extracted_text
        })

    except Exception as e:
        print("Upload error:", str(e))
        return jsonify({'error': 'Internal server error', 'details': str(e)}), 500

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    resume_text = data.get('resumeText')
    job_description = data.get('jobDescription')

    if not resume_text or not job_description:
        return jsonify({'error': 'Missing resume text or job description'}), 400

    try:
        # Extract key requirements from job description
        key_skills = extract_key_requirements(job_description)
        
        # Analyze resume against requirements
        analysis = {
            'match_score': calculate_match_score(resume_text, job_description, key_skills),
            'missing_keywords': find_missing_keywords(resume_text, key_skills),
            'key_matches': find_matching_skills(resume_text, key_skills),
            'suggestions': generate_improvement_suggestions(resume_text, job_description, key_skills)
        }
        
        return jsonify(analysis)
    except Exception as e:
        print("Analysis error:", str(e))
        return jsonify({'error': f'Analysis failed: {str(e)}'}), 500

def extract_key_requirements(job_description):
    # Extract skills, qualifications, and requirements
    skills_pattern = r'skills:|requirements:|qualifications:|experience in|proficiency in|knowledge of'
    sections = re.split(skills_pattern, job_description.lower(), flags=re.IGNORECASE)
    
    # Process and clean the extracted skills
    key_skills = []
    for section in sections[1:]:  # Skip the first section (usually job overview)
        skills = re.findall(r'\b\w+(?:\s+\w+){0,2}\b', section)
        key_skills.extend([skill.strip() for skill in skills if len(skill) > 2])
    
    return list(set(key_skills))

def calculate_match_score(resume_text, job_description, key_skills):
    score = 0
    max_score = len(key_skills)
    
    for skill in key_skills:
        if re.search(r'\b' + re.escape(skill) + r'\b', resume_text.lower()):
            score += 1
    
    return round((score / max_score) * 100) if max_score > 0 else 0

def find_missing_keywords(resume_text, key_skills):
    missing = []
    for skill in key_skills:
        if not re.search(r'\b' + re.escape(skill) + r'\b', resume_text.lower()):
            missing.append(skill)
    return missing

def find_matching_skills(resume_text, key_skills):
    matches = []
    for skill in key_skills:
        if re.search(r'\b' + re.escape(skill) + r'\b', resume_text.lower()):
            matches.append(skill)
    return matches

def generate_improvement_suggestions(resume_text, job_description, key_skills):
    suggestions = []
    missing_skills = find_missing_keywords(resume_text, key_skills)
    
    if missing_skills:
        suggestions.append(f"Add these key skills to your resume: {', '.join(missing_skills)}")
    
    # Check for experience and qualifications
    experience_match = re.search(r'(\d+)\+?\s*years?', job_description)
    if experience_match and not re.search(r'\d+\s*years?', resume_text):
        suggestions.append(f"Highlight your years of experience as the job requires {experience_match.group(0)}")
    
    # Check for education requirements
    education_terms = ['degree', 'bachelor', 'master', 'phd', 'certification']
    for term in education_terms:
        if term in job_description.lower() and term not in resume_text.lower():
            suggestions.append(f"Include your educational background, particularly any {term} qualifications")
    
    return suggestions

if __name__ == '__main__':
    app.run(debug=True)
