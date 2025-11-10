pipeline {
    agent any

    environment {
        COMPOSE_FILE = "docker-compose.dev.yml"
    }

    stages {
        stage('Checkout Code') {
            steps {
                echo "📦 Pulling latest code from GitHub..."
                git branch: 'main', url: 'https://github.com/dualangalakshan002/canteen.git'
            }
        }

        stage('Build & Start Containers') {
            steps {
                echo "🚀 Building and starting containers..."
                sh 'docker-compose -f $COMPOSE_FILE up -d --build'
            }
        }

        stage('List Running Containers') {
            steps {
                echo "🔍 Checking running containers..."
                sh 'docker ps'
            }
        }

        stage('Optional: Stop Containers') {
            steps {
                echo "🛑 Stopping containers if needed..."
                sh 'docker-compose -f $COMPOSE_FILE down || true'
            }
        }
    }

    post {
        success {
            echo "✅ Pipeline completed successfully!"
        }
        failure {
            echo "❌ Pipeline failed. Check logs for errors."
        }
    }
}
