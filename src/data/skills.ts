import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'AI & LLM Systems',
    icon: '🧠',
    description: 'Core AI engineering and language model systems',
    accent: 'violet',
    skills: [
      'LLMs', 'AI Agents', 'RAG', 'Fine-Tuning', 'LoRA', 'PEFT',
      'Prompt Engineering', 'LangChain', 'LangGraph', 'LlamaIndex',
      'Generative AI', 'vLLM', 'Ollama', 'Hugging Face',
    ],
  },
  {
    title: 'Computer Vision & NLP',
    icon: '👁',
    description: 'Visual intelligence and language understanding',
    accent: 'sky',
    skills: [
      'Computer Vision', 'Object Detection', 'OpenCV', 'YOLO',
      'NLP', 'Transformers', 'BERT', 'Seq2Seq',
      'PyTorch', 'TensorFlow', 'Keras', 'CNN',
    ],
  },
  {
    title: 'Backend & APIs',
    icon: '⚡',
    description: 'Production API development and system design',
    accent: 'emerald',
    skills: [
      'FastAPI', 'Python', 'Node.js', 'NestJS',
      'REST APIs', 'Webhooks', 'WebSockets',
      'Pandas', 'NumPy', 'scikit-learn',
      'Streamlit', 'Automation Pipelines',
    ],
  },
  {
    title: 'Data & Storage',
    icon: '🗄',
    description: 'Data engineering and vector storage',
    accent: 'amber',
    skills: [
      'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Redis Stack',
      'Vector PG', 'Embeddings',
      'Data Pipelines', 'Web Scraping',
      'Data Analysis', 'ETL',
    ],
  },
  {
    title: 'Voice & Multimodal',
    icon: '🎙',
    description: 'Real-time voice AI and multimodal systems',
    accent: 'rose',
    skills: [
      'LiveKit', 'Deepgram (STT)', 'Cartesia (TTS)',
      'Twilio', 'Real-time Streaming',
      'Vision-Language Models', 'Docling', 'OCR',
      'WhatsApp Cloud API',
    ],
  },
  {
    title: 'DevOps & Cloud',
    icon: '☁',
    description: 'Infrastructure, deployment, and orchestration',
    accent: 'cyan',
    skills: [
      'Docker', 'AWS', 'Kubernetes', 'Git',
      'CI/CD', 'Model Deployment',
      'n8n', 'Zapier',
      'Linux', 'Shell Scripting',
    ],
  },
]
