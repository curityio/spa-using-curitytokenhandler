// import fs from 'fs';
import path from 'path';
import {Configuration} from 'webpack';
import {merge} from 'webpack-merge';
import common from './webpack.common.js';
import {Configuration as DevServerConfiguration} from "webpack-dev-server";

const dirname = process.cwd();
const devServer: DevServerConfiguration = {

    /*server: {
        type: 'https',  
        options: {
            key: fs.readFileSync('../certs/example.ssl.key'),
            cert: fs.readFileSync('../certs/example.ssl.crt'),
        },
    },*/
    static: {
        directory: path.join(dirname, './dist'),
    },
    port: 3000,
    historyApiFallback: true,
    hot: true,
    allowedHosts: [
        'www.product.example',
    ],
    devMiddleware: {
        writeToDisk: true,
    },
};

const devConfig: Configuration = {
    mode: 'development',
    devServer,
};

export default merge(common, devConfig);
