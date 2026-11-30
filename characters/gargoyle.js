import chalk from 'chalk';

const stone = chalk.hex('#808080');
const moss = chalk.hex('#556b2f');
const amber = chalk.hex('#ffbf00');

export default ({ thoughts }) => `
       ${thoughts}
        ${thoughts}
        ${stone(`
             .:   .:-=+*#@#*+=-:.   :.
           .:*#  .:=+*##@@@##*+=:.  #*:.
          .:*#@ :=+*###@@@@@###*+=: @#*:.
        .:*#@@@-=+*##@@@@@@@@@##*+=-@@@#*:.
${chalk.gray('@#     ')}:*#@@@@+*##@@@@@@@@@@@@@@@##*+@@@@#*:     ${chalk.gray('#@')}
${moss('#')}${chalk.gray('@#          ')}.=+*##@@@@@@@@@@@@@##*+=.          ${chalk.gray('#@')}${moss('#')}
${moss('=##')}${chalk.gray('@#        ')}.=*#@@@${amber('.=*')}@@@@@${amber('*=.')}@@@#*=.        ${chalk.gray('#@')}${moss('##=')}
${moss('==##')}${chalk.gray('@#       ')}.:+*#@@${amber("'*'")}@#@#@${amber("'*'")}@@#*+:.       ${chalk.gray('#@')}${moss('##==')}
${moss('-===##')}${chalk.gray('@#      ')}:+*#@@@@=+#@#+=@@@@#*+:      ${chalk.gray('#@')}${moss('##===-')}
${moss('--===##')}${chalk.gray('@#    ')}.:+*#@@@##=+@+=##@@@#*+:.    ${chalk.gray('#@')}${moss('##===--')}
${moss('::--===#')}${chalk.gray('@#   ')}.:+*#@@@@@@@@@@@@@@@#*+:.   ${chalk.gray('#@')}${moss('#===--::')}
${moss(':::--===##')}${chalk.gray('@#  ')}.=+*#@@@@V@@@V@@@@#*+=.  ${chalk.gray('#@')}${moss('##===--:::')}
${moss('..:::--==#')}${chalk.gray('@@   ')}.:+*#@@@@@@@@@@@#*+:.   ${chalk.gray('@@')}${moss('#==--:::..')}
${moss('.:.:::--')}${chalk.gray('##@')}.:=+*##@@@@@@@@@@@@@@@##*+=:.${chalk.gray('@##')}${moss('--:::.:.')}
${moss(':::..:')}${chalk.gray('@@@##')}.:=+*#@@#:-#@@#@@#-:#@@#*+=:.${chalk.gray('##@@@')}${moss(':..:::')}
${moss(':.:')}${chalk.gray('**#')}${moss(':')}${chalk.gray('@@@#')}.:=+*##@@:=@#@@@#@=:@@##*+=:.${chalk.gray('#@@@')}${moss(':')}${chalk.gray('#**')}${moss(':.:')}
${moss('.')}${chalk.gray('++*')}${moss('::')}${chalk.gray('##')}${moss('.')}${chalk.gray('@')}${moss('-')}.:=+*#@#@:-@@#@#@@-:@#@#*+=:.${moss('-')}${chalk.gray('@')}${moss('.')}${chalk.gray('##')}${moss('::')}${chalk.gray('*++')}${moss('.')}
${chalk.gray('++')}${moss('.:.')}${chalk.gray('**')}${moss(':')}${chalk.gray('##')}${moss(':')}.:=+*#@@#:=#@@#@@#=:#@@#*+=:.${moss(':')}${chalk.gray('##')}${moss(':')}${chalk.gray('**')}${moss('.:.')}${chalk.gray('++')}
   ${moss('.')}${chalk.gray('+*')}${moss(':')}${chalk.gray('**')}${moss('.')}${chalk.gray('##')}.:=+*#@@:-@#@@@#@-:@@#*+=:.${chalk.gray('##')}${moss('.')}${chalk.gray('**')}${moss(':')}${chalk.gray('*+')}${moss('.')}
   ${chalk.gray('++')}${moss('::')}${chalk.gray('*')}${moss('.:')}${chalk.gray('*')}${moss(':')}.:=+*##@:=@@#@#@@=:@##*+=:.${moss(':')}${chalk.gray('*')}${moss(':.')}${chalk.gray('*')}${moss('::')}${chalk.gray('++')}
      ${chalk.gray('++')}${moss('..')}${chalk.gray('*')}${moss('.')}.:=+*#@#:-#@@#@@#-:#@#*+=:.${moss('.')}${chalk.gray('*')}${moss('..')}${chalk.gray('++')}
      ${chalk.gray('+  ')}${moss(':')}${chalk.gray('+')}${moss(': ')}.:=+*#@:=@#@@@#@=:@#*+=:. ${moss(':')}${chalk.gray('+')}${moss(':  ')}${chalk.gray('+')}
          ${chalk.gray('+  ')}.:=+*#@:-@@#@#@@-:@#*+=:.  ${chalk.gray('+')}
          ${chalk.gray('+V V')}:${chalk.gray('V')}+@@@@@@@@@@@@@@@@@+${chalk.gray('V')}:${chalk.gray('V V+')}
${chalk.gray('.:')}${moss('-@#@#@#')}${chalk.gray('@#@#@#')}${moss('@#@#@')}${chalk.gray('#@#@#@#@#@#')}${moss('@#@#@')}${chalk.gray('#@#@#@')}${moss('#@#@#@-')}${chalk.gray(':.')}
${chalk.gray('@@')}${moss('@@@#@@@')}${chalk.gray('@#@@@@')}${moss('#@@@@')}${chalk.gray('#@@@@#@@@@#')}${moss('@@@@#')}${chalk.gray('@@@@#@')}${moss('@@@#@@@')}${chalk.gray('@@')}
${chalk.gray(':-')}${moss('=#=#=#=')}${chalk.gray('#=#=#=')}${moss('#=#=#')}${chalk.gray('=#=#=#=#=#=')}${moss('#=#=#')}${chalk.gray('=#=#=#')}${moss('=#=#=#=')}${chalk.gray('-:')}
   ${chalk.gray("'     '      '     '     '     '      '     '")}
   ${chalk.gray('.            .     .     .     .            .')}
         ${chalk.gray('.            .     .            .')}
   ${chalk.gray('.                                           .')}
`)}
`;
