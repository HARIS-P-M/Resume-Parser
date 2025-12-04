import spacy
from fuzzywuzzy import fuzz
import fitz  # PyMuPDF
import docx2txt
import os

# Load SpaCy model
nlp = spacy.load("en_core_web_sm")

def parse_resume(file_path):
    """
    Extract raw text from resume based on file type.
    """
    try:
        ext = os.path.splitext(file_path)[1].lower()

        if ext == '.pdf':
            text = ""
            with fitz.open(file_path) as doc:
                for page in doc:
                    text += page.get_text()
            return text

        elif ext == '.docx':
            return docx2txt.process(file_path)

        elif ext == '.txt':
            with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
                return f.read()

        else:
            raise ValueError(f"Unsupported file type: {ext}")

    except Exception as e:
        raise ValueError(f"Error extracting text: {e}")

def extract_keywords(text):
    doc = nlp(text)
    return set(chunk.text.lower().strip() for chunk in doc.noun_chunks if len(chunk.text.split()) <= 3)

def compare_with_job_description(resume_text, job_description):
    resume_keywords = extract_keywords(resume_text)
    jd_keywords = extract_keywords(job_description)

    matches = []
    missing = []

    for keyword in jd_keywords:
        best_score = max((fuzz.partial_ratio(keyword, rk) for rk in resume_keywords), default=0)
        if best_score >= 70:
            matches.append((keyword, best_score))
        else:
            missing.append(keyword)

    score = int((len(matches) / len(jd_keywords)) * 100) if jd_keywords else 0

    return {
        'match_score': score,
        'matched_keywords': [k for k, _ in matches],
        'missing_keywords': missing,
        'suggestions': generate_suggestions(score, missing)
    }

def generate_suggestions(score, missing_keywords):
    suggestions = []
    if score < 60:
        suggestions.append("Add more relevant keywords from the job description.")
    if missing_keywords:
        suggestions.append(f"Include keywords like: {', '.join(missing_keywords[:5])}")
    if score >= 80:
        suggestions.append("Your resume matches well. Consider polishing formatting or layout.")
    return suggestions
