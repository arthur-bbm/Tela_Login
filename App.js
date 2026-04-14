import { useState } from 'react';
import { StyleSheet, Text, View, Button, Image, TextInput } from 'react-native';

export default function App() {

  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState()
  const [estoque, setEstoque] = useState()
  const [codigo, setCodigo] = useState('')
  const [erroNome, setErroNome] = useState('')
  const [erroPreco, setErroPreco] = useState('')
  const [erroEstoque, setErroEstoque] = useState('')
  const [erroCodigo, setErroCodigo] = useState('')

  function validar(){
    const apenasLetras = /^[a-zA-Z]+$/;
    const apenasNumeros = /^[0-9]+$/;
    const codigoValido = /^[A-Za-z0-9]+$/; //Nao sei verificar a quantidade de caracter

    if (apenasLetras.test(nome) == false) {
      setErroNome('Nome deve possuir apenas letras')
      return
    }else{
      setErroNome(undefined)
    }

    if (nome.length < 3) {
      setErroNome('Nome deve ser maior de 3 letras')
      return
    }else{
      setErroNome(undefined)
    }

    if (apenasNumeros.test(preco) == false) {
      setErroPreco('Preco deve possuir apenas numeros')
      return
    }else{
      setErroPreco(undefined)
    }

    if (preco <= 0) {
      setErroPreco('O preco deve ser maior que 0')
      return
    }else{
      setErroPreco(undefined)
    }

    if (apenasNumeros.test(estoque) == false) {
      setErroEstoque('Estoque deve possuir apenas numeros')
      return
    }else{
      setErroEstoque(undefined)
    }

    if (estoque < 0) {
      setErroEstoque('O estoque nao pode ser negativo')
      return
    }else{
      setErroEstoque(undefined)
    }

    if (codigoValido.test(codigo) == false) {
      setErroCodigo('Formato inválido. Use 3 letras e 4 numeros')
      return
    }else{
      setErroCodigo(undefined)
    }

    alert('Nome gravado com sucesso')

  }

  return (
    <View style={styles.container}>
      <Image style={styles.icon} source={require('./assets/icone.png')}/>
      <Text style={styles.titulo}>Novo Produto</Text>
      <Text>Preencha os dados do inventário</Text>
      <View style={styles.div_input_longo}>
        <Text>Nome do Produto</Text>
        <TextInput 
          style={styles.input_longo} 
          placeholder='Ex: Teclado Mecânico'
          placeholderTextColor={'grey'}
          onChangeText={setNome}
          value={nome}
          />
        {erroNome && <Text style={{color: 'red'}}>{erroNome}</Text>}
      </View>
      <View style={styles.div_input_curto}>
        <View>
          <Text>Preço (R$)</Text>
          <TextInput 
            style={styles.input_curto} 
            placeholder='0.00'
            placeholderTextColor={'grey'}
            onChangeText={setPreco}
            value={preco}
          />
          {erroPreco && <Text style={{color: 'red'}}>{erroPreco}</Text>}
        </View>
        <View>
          <Text>Estoque</Text>
          <TextInput 
            style={styles.input_curto} 
            placeholder='0'
            placeholderTextColor={'grey'}
            onChangeText={setEstoque}
            value={estoque}
          />
          {erroEstoque && <Text style={{color: 'red'}}>{erroEstoque}</Text>}
        </View>
      </View>
      <View style={styles.div_input_longo}>
        <Text>Código identificador</Text>
        <TextInput 
          style={styles.input_longo} 
          placeholder='ABC1234'
          placeholderTextColor={'grey'}
          onChangeText={setCodigo}
          value={codigo}
          />
          {erroCodigo && <Text style={{color: 'red'}}>{erroCodigo}</Text>}
      </View>
      <Button title='Gravar Produto' onPress={validar}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 50,
    height: 50
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  div_input_longo: {
    padding: 30
  },
  input_longo: {
    width: 400,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1
  },
  div_input_curto: {
    flexDirection: 'row',
    gap: 50
  },
  input_curto: {
    width: 175,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1
  },
});
