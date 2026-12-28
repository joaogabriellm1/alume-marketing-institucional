module.exports = {
    ci: {
        collect: {
            startServerCommand: 'npm run preview -- --host 127.0.0.1 --port 4327',
            startServerReadyPattern: 'Local',
            url: [
                '/',
                '/servicos/',
                '/servicos/branding/',
                '/blog/',
                '/contato/',
                '/trabalhe-conosco/',
            ].map((path) => `http://127.0.0.1:4327${path}`),
            numberOfRuns: 3,
        },
        assert: {
            assertions: {
                'categories:performance': ['error', { minScore: 0.9 }],
                'categories:accessibility': ['error', { minScore: 1 }],
                'categories:best-practices': ['error', { minScore: 0.95 }],
                'categories:seo': ['error', { minScore: 0.95 }],
            },
        },
        upload: {
            target: 'filesystem',
            outputDir: './.lighthouseci/reports',
        },
    },
};
