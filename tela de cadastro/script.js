function mudaMensagem () {
    var nome = document.f.nome;
    var nomeM = document.f.nomeM;
    var login = document.f.login;
    var senha = document.f.login;
    var senhaConfirm = document.f.senhaConfirm
    var cpf = document.f.cpf;

    if (nome.value == '') {
        nome.setCustomValidity ('O campo nome deve ser preenchido');
    }
    else {
        nome.setCustomValidity ('O campo nome deve ter ao menos 15 caracteres');
    }   
    if (nomeM.value =='') {
        nomeM.setCustomValidity ('O campo nome materno deve ser preenchido');
    }
    if (cpf.value =='') {
        cpf.setCustomValidity ('O campo cpf deve ser preenchido');
    } 
    if (login.value == '') {
        login.setCustomValidity ('O campo login deve ser preenchido');
    }
    else {
        login.setCustomValidity (' O campo Login deve ter 6 caracteres alfabéticos');
    }
    if (senha.value == '') {
        senha.setCustomValidity ('O campo senha deve ser preenchido');
    }
    else { 
        senha.setCustomValidity ('O campo senha deve ter 8 caracteres alfabéticos')

    }
    if (senhaConfirm !== senha) {
        senhaConfirm.setCustomValidity ('Os campos senha e confirmar a senha devem ser iguais')
    }
} 