import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    backgroundColor: '#282c34'
  },
  buttonContainer: {
    marginBottom: 10,
    alignItems: 'center'
  },
  pointContainer: {
    marginBottom: 20,
    alignItems: 'center',
    backgroundColor: '#4a4e69',
    borderRadius: 10,
    padding: 10
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10
  },
  label: {
    color: '#FFFFFF',
    fontSize: 18,
    marginBottom: 10
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    borderColor: '#FFFFFF',
    borderWidth: 1,
    padding: 8,
    textAlign: 'center',
    marginRight: 10
  },
  mapView: {
    width: '100%',
    height: 300,
    marginTop: 20
  }
});

export default styles;