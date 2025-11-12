const morgan = require('morgan');
const config = require('./config/config');

if (config.env === 'development') {
        app.use(morgan('dev'));
} else{

        app.use(morgan('combined'));    
}
         