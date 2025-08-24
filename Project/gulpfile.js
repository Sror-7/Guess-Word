var gulp = require('gulp'),
    concat = require('gulp-concat'),
    autoprefixer = require('gulp-autoprefixer').default,
    sass = require('gulp-sass')(require('sass')),
    pug = require('gulp-pug'),
    ts = require('gulp-typescript');

    const tsProject = ts.createProject("tsconfig.json", {
      module: "es6"
    });
    


    var paths = {
      pug: 'src/pug/*.pug',
      sass: 'src/sass/**/*.scss',
      ts: 'src/ts/**/*.ts',
      dist: 'dist/',
    };

    
    gulp.task("js", function () {
      return tsProject
        .src()
        .pipe(tsProject())
        .pipe(gulp.dest(paths.dist + "js"));
    });

gulp.task('html', function() {
  return gulp.src(paths.pug)
    .pipe(pug({ pretty: true }))
    .pipe(gulp.dest(paths.dist));
});

gulp.task('css', function() {
  return gulp.src(paths.sass)
    .pipe(sass().on('error', sass.logError))
    .pipe(autoprefixer({ cascade: false }))
    .pipe(concat('main.css'))
    .pipe(gulp.dest(paths.dist + 'css'));
});


// gulp.task('js', function () {
//     return gulp.src(paths.ts)
//         .pipe(ts())
//         .pipe(gulp.dest(paths.dist + 'js'));
// });

gulp.task('watch', function() {
  gulp.watch(paths.pug, gulp.series('html'));
  gulp.watch(paths.sass, gulp.series('css'));
  gulp.watch(paths.ts, gulp.series('js'));
});
