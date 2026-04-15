import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Modal, ActivityIndicator, ImageBackground, Switch } from 'react-native';

import Slider from '@react-native-community/slider';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {

  const [ativos, setAtivos] = useState([
    { id: '1', nome: 'Motor A1', status: 'Aguardando' },
    { id: '2', nome: 'Prensa P10', status: 'Aguardando' },
    { id: '3', nome: 'Esteira E5', status: 'Aguardando' },
    { id: '4', nome: 'Compressor C2', status: 'Aguardando' },
    { id: '5', nome: 'Bomba B8', status: 'Aguardando' }
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [ativoSelecionado, setAtivoSelecionado] = useState(null);
  const [frequencia, setFrequencia] = useState(100);
  const [inversor, setInversor] = useState(false);
  const [loading, setLoading] = useState(false);

  const abrirTeste = (item) => {
    setAtivoSelecionado(item);
    setModalVisible(true);
  };

  const enviarLaudo = () => {

    setLoading(true);

    setTimeout(() => {

      const dataAtual = new Date().toLocaleString();

      const novaLista = ativos.map(item => {
        if (item.id === ativoSelecionado.id) {
          return {
            ...item,
            status: `Verificada em ${dataAtual}`
          };
        }
        return item;
      });

      setAtivos(novaLista);
      setLoading(false);
      setModalVisible(false);

    }, 2000);

  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>

        <View style={styles.container}>

          <Text style={styles.titulo}>
            Dashboard Manutenção Preditiva
          </Text>

          <FlatList
            data={ativos}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (

              <TouchableOpacity
                style={styles.item}
                onPress={() => abrirTeste(item)}
              >
                <Text style={styles.nome}>
                  {item.nome}
                </Text>

                <Text style={styles.status}>
                  {item.status}
                </Text>

              </TouchableOpacity>

            )}
          />

          {/* Modal Teste */}
          <Modal
            visible={modalVisible}
            animationType="slide"
          >

            <SafeAreaView style={{ flex: 1 }}>

              <ImageBackground
                source={{
                  uri: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800"
                }}
                style={styles.background}
              >

                <View style={styles.overlay}>

                  <Text style={styles.modalTitulo}>
                    Teste Vibracional - {ativoSelecionado?.nome}
                  </Text>

                  <View style={styles.box}>

                    <Text>
                      Frequência: {frequencia} Hz
                    </Text>

                    <Slider
                      minimumValue={0}
                      maximumValue={500}
                      step={5}
                      value={frequencia}
                      onValueChange={setFrequencia}
                    />

                  </View>

                  <View style={styles.switchRow}>
                    <Text>Ativar Inversor</Text>

                    <Switch
                      value={inversor}
                      onValueChange={setInversor}
                    />
                  </View>

                  <TouchableOpacity
                    style={styles.botao}
                    onPress={enviarLaudo}
                  >
                    <Text style={styles.botaoTexto}>
                      Enviar Laudo
                    </Text>
                  </TouchableOpacity>

                </View>

                {loading && (
                  <View style={styles.loading}>
                    <ActivityIndicator size="large" color="#fff" />
                    <Text style={{ color: "#fff" }}>
                      Sincronizando SGSET...
                    </Text>
                  </View>
                )}

              </ImageBackground>

            </SafeAreaView>

          </Modal>

        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0f172a'
  },

  titulo: {
    fontSize: 20,
    color: '#38bdf8',
    marginBottom: 20,
    fontWeight: 'bold'
  },

  item: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8
  },

  nome: {
    fontWeight: 'bold'
  },

  status: {
    color: '#555'
  },

  background: {
    flex: 1
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 20
  },

  modalTitulo: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 20
  },

  box: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20
  },

  botao: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold'
  },

  loading: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center'
  }

});