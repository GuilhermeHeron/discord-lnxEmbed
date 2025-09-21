const Discord = require("discord.js");
const bot = new Discord.Client();
const prefix = '+'
//var emoji = member.guild.emojis.cache.find(emoji => emoji.name === 'diamond')
//const member = (member.id = '505901197484621846')

const token = "seu token";
bot.login(token);
bot.on('ready', () => {
    console.log('Lnx Patricio está online')
})



// #####################################################   musica   ############################################################################

let musica = new Discord.MessageEmbed()
    .setColor('#993399')
    .setTitle(`Lnx Store | Bot de musica`)
    .setImage('https://cdn.discordapp.com/attachments/1125258967686324274/1125858149308579901/produtos.png')
    .setDescription('```R$20.00```')
    .setFooter('Abra um ticket para pegar seu bot de musica')
    .setTimestamp();

bot.on('message', msg => {
    if (msg.content === `${prefix}musica`) {
        msg.channel.send(musica)
    }
})


// #####################################################   welcome   ############################################################################


let welcome = new Discord.MessageEmbed()
    .setColor('#993399')
    .setTitle(`Lnx Store | Welcome Bot`)
    .setImage('https://cdn.discordapp.com/attachments/1125258967686324274/1125858149308579901/produtos.png')
    .setDescription('```R$15.00```')
    .setFooter('Abra um ticket para pegar seu welcome bot')
    .setTimestamp();

bot.on('message', msg => {
    if (msg.content === `${prefix}welcome`) {
        msg.channel.send(welcome)
    }
})



// #####################################################   welcome   ############################################################################


let embed = new Discord.MessageEmbed()
    .setColor('#993399')
    .setTitle(`Lnx Store | Embed Bot`)
    .setImage('https://cdn.discordapp.com/attachments/1125258967686324274/1125858149308579901/produtos.png')
    .setDescription('```R$X.00```')
    .setFooter('Bot totalmente configurado na hora para o cliente')
    .setTimestamp();

bot.on('message', msg => {
    if (msg.content === `${prefix}embed`) {
        msg.channel.send(embed)
    }
})


// #####################################################   gen   ############################################################################


let gerador = new Discord.MessageEmbed()
    .setColor('#993399')
    .setTitle(`Lnx Store | Bot de gerador`)
    .setImage('https://cdn.discordapp.com/attachments/1125258967686324274/1125858149308579901/produtos.png')
    .setDescription('```R$30.00```')
    .setFooter('Abra um ticket para pegar seu bot de gerador')
    .setTimestamp();

bot.on('message', msg => {
    if (msg.content === `${prefix}gerador`) {
        msg.channel.send(gerador)
    }
})


// #####################################################   ticket   ############################################################################


let ticket = new Discord.MessageEmbed()
    .setColor('#993399')
    .setTitle(`Lnx Store | Bot de ticket`)
    .setImage('https://cdn.discordapp.com/attachments/1125258967686324274/1125858149308579901/produtos.png')
    .setDescription('```R$15.00```')
    .setFooter('Abra um ticket para pegar seu bot de ticket')
    .setTimestamp();

bot.on('message', msg => {
    if (msg.content === `${prefix}ticket`) {
        msg.channel.send(ticket)
    }
})














































/*

bot.on("guildMemberAdd", async (member) => {

    let guild = bot.guilds.cache.get("1124809817840701524") //id do servidor
    let channel = bot.channels.cache.get("1124809818385956891") // id do canal de bem vindos
    let emoji = member.guild.emojis.cache.find(emoji => emoji.name === 'diamond')

    if (guild != member.guild) {
        return console.log('sai poha')
    } else {
        
        let embed = new Discord.MessageEmbed()
        .setColor('#993399') // cor do ladinho
        .setAuthor(member.user.tag, member.user.displayAvatarURL()) // nome e foto do player
        .setTitle(`${emoji} Lnx Store ${emoji}`) // emoji
        .setImage('https://cdn.discordapp.com/attachments/1125258967686324274/1125259011739090995/standard.gif') // foto gif
        .setDescription(`${member.user}, bem vindo ao servidor ${guild.name} !!!`) // descrição  
        // (   ${member.guild.memberCount} membros     // contagem de membros   )
        .setThumbnail(member.user.displayAvatarURL({ dynamic: true, format: "png", size: 1024})) // destacar foto do player
        .setFooter('ID do usuário: ' + member.user.id)
        .setTimestamp();

        await channel.send(embed)

        let role = guild.roles.cache.get("1124809817840701526"); // ID do cargo que você deseja adicionar
        if (role) {
            await member.roles.add(role); // dar cargo "membro" para quem está entrando
        }
    }
})

*/
