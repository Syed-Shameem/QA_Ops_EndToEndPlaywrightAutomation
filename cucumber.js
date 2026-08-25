module.exports = {
    default: {
        requireModule: ['tsx/cjs'],

        require: [
            'src/hooks/**/*.ts',
            'src/step_definitions/**/*.ts'
        ],

        paths: [
            'src/features/**/*.feature'
        ]
    }
};