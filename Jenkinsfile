pipeline {
    agent {
        docker {
            image 'cypress/browsers:latest'
            args '-u root --entrypoint= --ipc=host'
        }
    }

    parameters {
        choice(name: 'BROWSER', choices: ['chrome', 'firefox', 'electron'], description: 'Navigateur pour lancer les tests')
        booleanParam(name: 'isTAG', defaultValue: false, description: 'Cocher pour lancer seulement un tag (sinon tous les tests)')
        choice(name: 'TAG', choices: ['@smoke', '@TNR', '@REG'], description: 'Tag des tests à lancer')
    }

    stages {
        stage('Nettoyage') {
            steps {
                sh 'rm -rf cypress/reports cypress/screenshots cypress/videos allure-results'
            }
        }
        stage('Check versions') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }
        stage('Installation dépendances') {
            steps {
                sh 'npm ci'
            }
        }
        stage('Lancer les tests Cypress') {
            steps {
                script {
                    if (params.isTAG) {
                        sh "npx cypress run --browser ${params.BROWSER} --expose grepTags=${params.TAG}"
                    } else {
                        sh "npx cypress run --browser ${params.BROWSER}"
                    }
                }
            }
        }
    }

    post {
        always {
            // Générer le rapport Mochawesome
            sh 'npm run report:merge || true'
            sh 'npm run report:generate || true'

            // Archiver rapports, captures, vidéos et résultats Allure
            archiveArtifacts artifacts: 'cypress/reports/**/*.html, cypress/screenshots/**/*, cypress/videos/**/*, allure-results/**/*', allowEmptyArchive: true
        }
    }
}