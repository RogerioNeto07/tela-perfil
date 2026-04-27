import { StyleSheet, Text, View, TouchableOpacity, ViewStyle, ScrollView } from 'react-native';

interface AvatarProps {
  iniciais: string;
  corDeFundo: string;
  tamanho?: number;
}

interface StatItem {
  text: string;
  number: string;
}

interface BotaoPerfil {
  text: string;
  corDeFundo: string;
  corDaLetra: string;
  corDaBorda: string
}

interface Interesse {
  text: string;
}

interface BadgeProps {
  emoji: string;
  titulo: string;
  descricao: string;
  corDeFundo: string;
}

const Avatar: React.FC<AvatarProps> = ({ iniciais, corDeFundo, tamanho = 80 }) => {
  return (
    <View style={[
      styles.circulo, 
      { 
        backgroundColor: corDeFundo, 
        width: tamanho, 
        height: tamanho, 
        borderRadius: tamanho / 2 
      }
    ]}>
      <Text style={[styles.texto, { fontSize: tamanho * 0.4 }]}>
        {iniciais.toUpperCase()}
      </Text>
    </View>
  );
};

const StatItem: React.FC<StatItem> = ({ text, number}) => {
  return(
                 <View style={[styles.rectangles]}>
                  <Text style={{ color: '#386e4f', fontSize: 20 }}>{number}</Text>
                  <Text style={{ color: '#1b6e3e', fontSize: 11 }}>{text}</Text>
                 </View>
  )
}

const BotaoPerfil: React.FC<BotaoPerfil> = ({ text, corDeFundo, corDaLetra, corDaBorda}) =>{
  return(
      <View style={[
      styles.smallBlock, 
      styles.darkBlock,
      {
        backgroundColor: corDeFundo,
        borderColor: corDaBorda
      }
      ]}>
        <Text style={{ color: corDaLetra }}>{text}</Text>
      </View>
  )
}

const Interesse: React.FC<Interesse> = ({text}) => {
return (
  <View style={styles.search}>
                <Text style={{ color: '#1b6e3e' }}>{text}</Text>
              </View>
)
}

const BadgeConquista: React.FC<BadgeProps> = ({ emoji, titulo, descricao, corDeFundo }) => {
  return (
    <View style={styles.badgeContainer}> 
      <View style={[
        styles.iconCircle,
        {
          backgroundColor: corDeFundo,
        }
        ]}>
        <Text style={styles.emojiText}>{emoji}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text
        numberOfLines={1} 
        ellipsizeMode="tail">
          {descricao}</Text>
      </View>
    </View>
  );
};

export default function Tela2() {
  return (
   <View style={styles.container}>

    <ScrollView style={styles.section} 
        contentContainerStyle={styles.sectionContent}
        showsVerticalScrollIndicator={false}>
    <View style={styles.cardHeader}>
      <Avatar iniciais='JR' corDeFundo='#2ecc71'/>
    </View>
    <View style={styles.legenda}>
      <Text style={styles.nomePessoa}>José Rogério</Text>
      <Text style={styles.profissao}>Desenvolvedor Backend - IFRN</Text>
      <Text style={styles.descricaoHobby}>Apaixonado por jogos</Text>
    </View>


        
              <View style={styles.rectangleRow}>
                <StatItem text='Posts' number='221'></StatItem>
                 <StatItem text='Following' number='1.4k'></StatItem>
                 <StatItem text='Followers' number='993'></StatItem>
              </View>

                <View style={styles.rowInner}>
                  <BotaoPerfil text='Follow' corDeFundo='#2ecc71' corDaLetra='#ffffff' corDaBorda='#ffffff'></BotaoPerfil>
                  <BotaoPerfil text='Message' corDeFundo='#ffffff' corDaLetra='#2ecc71' corDaBorda='#2ecc71'></BotaoPerfil>
                </View>

              
              <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Interesses</Text>
              <View style={styles.interesses}>
              <Interesse text='Django'></Interesse>
              <Interesse text='Python'></Interesse>
              <Interesse text='C++'></Interesse>
              <Interesse text='Flask'></Interesse>
              <Interesse text='Java'></Interesse>
              <Interesse text='Spring'></Interesse>
              </View>

              <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Conquistas Recentes</Text>
              <BadgeConquista 
                emoji="⚡" 
                titulo="Contribuinte veloz" 
                descricao="Resolveu uma issue em menos de 15 minutos"
                corDeFundo='#ffee00'
              />
              <BadgeConquista 
                emoji="📅" 
                titulo="Sequência Épica" 
                descricao="Conquistou uma sequência de 10 dias" 
                corDeFundo='#be2929'
              />
              <BadgeConquista 
                emoji="🏆" 
                titulo="Top Contributor" 
                descricao="Ficou entre os 10 melhores do mês" 
                corDeFundo='#4429be'
              />
              </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 100,
    backgroundColor: '#c8d416',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeContainer: {
    flexDirection: 'row', 
    alignItems: 'center',
    marginBottom: 1,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#f1eeee',
    borderColor: '#ffffff',
    padding: 5
  },
  emojiText: {
    fontSize: 24,
  },
  content: {
    marginLeft: 12,
    flex: 1,
  },
  titulo: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  descricao: {
    fontSize: 14,
    color: '#666',
  },
  interesses:{
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  search: {
    height: 35,
    minWidth: 50,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: '#abd8be',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#2ecc71',
    paddingHorizontal: 20,
    paddingTop: 50,
    gap: 15,
  },
  darkBlock: {
    backgroundColor: '#1C1C2D',
    borderRadius: 8,
  },
  rowInner: {
    flexDirection: 'row',
    gap: 15,
  },
  smallBlock: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  rectangles:{
    height: 55,
    width: '25%',
    borderRadius: 8,
    backgroundColor: '#abd8be',
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#c7c7c7',
  },
  sectionContent: {
    padding: 15,
    gap: 20,
    paddingBottom: 30,
  },
   rectangleRow:{
    flexDirection: 'row',
    gap: 30,
    justifyContent: 'center',
  },
  circulo: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  texto: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  cardHeader: {
    alignItems: 'center',
    marginBottom: 10,
  },
  legenda: {
    alignItems: 'center',
    gap: 4,
  },
  nomePessoa: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  profissao: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  descricaoHobby: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
});