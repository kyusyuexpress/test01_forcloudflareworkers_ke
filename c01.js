const sleep = (time) => new Promise((r) => setTimeout(r, time));

document.addEventListener('DOMContentLoaded', (event) =>{
    const t01 = document.getElementById('text01')

    async function texttyper(text) {
        //const textlen = length(text);
        let buf = [];
        for(char of text){
            await sleep(100);
            buf.push(char);
            t01.innerHTML = buf.join('');
        }
    }

    let te = `このドメインはこの下にいろいろつける前提のものです。<br>必要があればサブドメインを作って、そこにサービスなどを投げます。<br>管理者と連絡を取りたい方は以下に <br><input type="button" value="連絡先" href="asset/renrakusaki.png">`;
    texttyper(te);

}
)

