import CIcon from '@coreui/icons-react';
import { CButton } from '@coreui/react';
import React from 'react';
import Dropzone from 'react-dropzone';
import { wtBytesToSize } from '../../helpers/commons/utils';
import "./WidgetMediaUploader.css"
import { cilDrop, cilX } from '@coreui/icons';

class WidgetMediaUploader extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      files: [],
    }
  }

  componentDidMount() {
    const { attachments } = this.props;
    this.setState({ files: attachments ? attachments : [] });
  }

  onChange(acceptedFiles) {
    const { files } = this.state;

    //set file preview path
    for (const file of acceptedFiles) {
      file.file_preview_path = URL.createObjectURL(file);
    }

    //if files are already there concat new files with old files
    if (files.length > 0) {
      this.setState({ files: this.state.files.concat(acceptedFiles) }, () => this.props.onChange(this.state.files));
    }
    else {
      this.setState({ files: acceptedFiles }, () => this.props.onChange(this.state.files));
    }


  }

  removeSelection(index) {
    const { files } = this.state;
    files.splice(index, 1);

    this.setState({ files: files }, () => this.props.onChange(this.state.files));
  }


  render() {
    const { files } = this.state;
    const { isDisabled } = this.props;

    return (
      <React.Fragment>
        <div className='widget-media'>
          <Dropzone
            onDrop={acceptedFiles => this.onChange(acceptedFiles)}
            disabled={isDisabled}
          >
            {({ getRootProps, getInputProps }) => (
              <section className='dropzone-section'>
                <div {...getRootProps()} >
                  <input {...getInputProps()} />

                  <div>
                    <CIcon icon={cilDrop}/>
                    <p>drag 'n' drop files here, or click to upload.</p>
                  </div>

                </div>
              </section>
            )}
          </Dropzone>
          {(files && files.length > 0) &&
            <aside>
              <h4>Files</h4>
              <ul>
                {files.map((file, dex) =>

                  <li key={'fb-' + dex} style={{ display: "box", padding: 5 }}>
                    <a href={file.file_preview_path} target="_blank" rel="noopener noreferrer">
                      <strong>{(dex + 1) + ") " + file.name } </strong>
                    </a>
                    <CButton disabled={isDisabled} size="sm"
                      style={{ border: 0, background: "transparent", cursor: "pointer" }}
                      onClick={() => this.removeSelection(dex)}>
                      <CIcon icon={cilX} style={{color:'blue'}}/>
                    </CButton>
                  </li>
                )}
              </ul>
            </aside>
          }
        </div >
      </React.Fragment>
    )
  }
}

export default WidgetMediaUploader;